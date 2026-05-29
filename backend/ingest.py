import os
import glob
from typing import List, Dict
import markdown
from bs4 import BeautifulSoup
from langchain_text_splitters import RecursiveCharacterTextSplitter
from qdrant_client import QdrantClient
from qdrant_client.http.models import VectorParams, Distance
from openai import OpenAI
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configuration
DOCS_DIR = "../frontend/docs"
COLLECTION_NAME = "physical_ai_textbook"
QDRANT_URL = os.getenv("QDRANT_URL")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

# Initialize Clients
qdrant_client = QdrantClient(url=QDRANT_URL, api_key=QDRANT_API_KEY)
openai_client = OpenAI(api_key=OPENAI_API_KEY)

def get_embedding(text: str) -> List[float]:
    response = openai_client.embeddings.create(
        input=text,
        model="text-embedding-3-small"
    )
    return response.data[0].embedding

def load_documents() -> List[Dict]:
    """
    Reads all markdown files in the docs directory.
    Returns a list of dictionaries with 'content' and 'metadata'.
    """
    documents = []
    files = glob.glob(os.path.join(DOCS_DIR, "**/*.md"), recursive=True)
    
    print(f"Found {len(files)} markdown files.")
    
    for file_path in files:
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
            
            # Simple metadata extraction (filename as chapter)
            filename = os.path.basename(file_path)
            chapter_name = filename.replace(".md", "").replace("-", " ").title()
            
            documents.append({
                "content": content,
                "metadata": {"source": filename, "chapter": chapter_name}
            })
    
    return documents

def split_text(text: str) -> List[str]:
    """
    Splits text into chunks suitable for embedding.
    """
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200,
        separators=["\n\n", "\n", " ", ""]
    )
    return splitter.split_text(text)

def ingest():
    # 1. Check/Create Collection
    collections = qdrant_client.get_collections()
    exists = any(c.name == COLLECTION_NAME for c in collections.collections)
    
    if not exists:
        print(f"Creating collection '{COLLECTION_NAME}'...")
        qdrant_client.create_collection(
            collection_name=COLLECTION_NAME,
            vectors_config=VectorParams(size=1536, distance=Distance.COSINE) # 1536 for text-embedding-3-small
        )
    else:
        print(f"Collection '{COLLECTION_NAME}' already exists.")

    # 2. Load and Process Documents
    docs = load_documents()
    points = []
    point_id = 0
    
    print("Processing documents...")
    for doc in docs:
        chunks = split_text(doc["content"])
        chapter = doc["metadata"]["chapter"]
        
        print(f"  - {chapter}: {len(chunks)} chunks")
        
        for chunk in chunks:
            # Generate Embedding
            embedding = get_embedding(chunk)
            
            # Create Point
            points.append({
                "id": point_id,
                "vector": embedding,
                "payload": {
                    "content": chunk,
                    "chapter": chapter,
                    "source": doc["metadata"]["source"]
                }
            })
            point_id += 1

    # 3. Upload to Qdrant
    if points:
        print(f"Uploading {len(points)} vectors to Qdrant...")
        qdrant_client.upsert(
            collection_name=COLLECTION_NAME,
            points=points
        )
        print("Upload complete!")
    else:
        print("No data to upload.")

if __name__ == "__main__":
    if not OPENAI_API_KEY:
        print("Error: OPENAI_API_KEY not found in .env")
    elif not QDRANT_URL:
        print("Error: QDRANT_URL not found in .env")
    else:
        ingest()
