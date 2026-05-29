from typing import List, Optional
import os
from openai import OpenAI
from qdrant_client import QdrantClient
from qdrant_client.http.models import Filter, FieldCondition, MatchValue
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# --- Configuration ---
# You should manage these securely
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
QDRANT_URL = os.getenv("QDRANT_URL")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")

class VectorStore:
    def __init__(self):
        # Initialize clients
        self.openai_client = OpenAI(api_key=OPENAI_API_KEY)
        self.qdrant_client = QdrantClient(
            url=QDRANT_URL, 
            api_key=QDRANT_API_KEY,
        )
        self.collection_name = "physical_ai_textbook"

    def get_embedding(self, text: str) -> List[float]:
        """Convert text to vector using OpenAI text-embedding-3-small."""
        response = self.openai_client.embeddings.create(
            input=text,
            model="text-embedding-3-small"
        )
        return response.data[0].embedding

    def search(self, query: str, limit: int = 3, filter_chapter: Optional[str] = None) -> List[dict]:
        """Search Qdrant for relevant text chunks."""
        embedding = self.get_embedding(query)
        
        query_filter = None
        if filter_chapter:
            query_filter = Filter(
                must=[
                    FieldCondition(
                        key="chapter",
                        match=MatchValue(value=filter_chapter)
                    )
                ]
            )

        search_result = self.qdrant_client.search(
            collection_name=self.collection_name,
            query_vector=embedding,
            limit=limit,
            query_filter=query_filter
        )
        
        # Format results
        results = []
        for hit in search_result:
            results.append({
                "content": hit.payload.get("content", ""),
                "chapter": hit.payload.get("chapter", "Unknown"),
                "score": hit.score
            })
        return results

class RAGPipeline:
    def __init__(self):
        self.vector_store = VectorStore()
        self.openai_client = OpenAI(api_key=OPENAI_API_KEY)

    def answer_question(self, question: str, history: List[dict] = [], selected_text: Optional[str] = None) -> str:
        """
        Main logic:
        1. Embed question.
        2. Retrieve context from Qdrant.
        3. Augment prompt with context + history + selected text.
        4. Call GPT-4o-mini (or similar) to answer.
        """
        
        # 1. Retrieve Context
        # If user selected text, that is the PRIMARY context.
        # Otherwise, search vector DB.
        context_str = ""
        
        if selected_text:
            context_str += f"--- USER SELECTED TEXT ---\n{selected_text}\n--- END SELECTED TEXT ---\n\n"
        
        # Search regardless to provide background knowledge
        docs = self.vector_store.search(question)
        if docs:
            context_str += "--- RELEVANT BOOK SECTIONS ---"
            for doc in docs:
                context_str += f"[Chapter: {doc['chapter']}]\n{doc['content']}\n\n"
        
        # 2. Construct System Prompt
        system_message = {
            "role": "system",
            "content": (
                "You are an AI teaching assistant for the 'Physical AI & Humanoid Robotics' course. "
                "Answer the student's question based on the provided context from the textbook. "
                "If the answer is not in the context, use your general knowledge but mention that it's not explicitly in the book. "
                "Be concise, encouraging, and technically accurate regarding ROS 2, Isaac Sim, and Robotics."
            )
        }
        
        # 3. Construct Messages
        messages = [system_message]
        
        # Add History (simplified for now)
        # In production, ensure history doesn't exceed token limits
        for msg in history[-5:]:
            messages.append({"role": msg['role'], "content": msg['content']})
            
        # Add Context + Question
        user_content = f"Context:\n{context_str}\n\nQuestion: {question}"
        messages.append({"role": "user", "content": user_content})

        # 4. Generate Answer
        response = self.openai_client.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages,
            temperature=0.3, # Low temperature for factual answers
        )
        
        return response.choices[0].message.content
