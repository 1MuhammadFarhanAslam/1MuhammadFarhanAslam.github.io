from fastapi import FastAPI, HTTPException, Request, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import uvicorn
import os
from typing import List, Optional
from dotenv import load_dotenv
from rag import RAGPipeline

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Physical AI Textbook Chatbot",
    description="API for RAG Chatbot using FastAPI, Qdrant, and OpenAI.",
    version="0.1.0"
)

# CORS (Allow frontend to connect)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Models ---
class ChatMessage(BaseModel):
    role: str = Field(..., description="The role of the message sender (user/assistant)")
    content: str = Field(..., description="The content of the message")

class ChatRequest(BaseModel):
    conversation_id: str = Field(..., description="Unique ID for the conversation context")
    messages: List[ChatMessage] = Field(..., description="History of messages")
    selected_text: Optional[str] = Field(None, description="Text selected by the user in the book (context)")

class ChatResponse(BaseModel):
    reply: str
    sources: Optional[List[str]] = []

# --- Dependencies ---
# Initialize RAG Pipeline globally or as a dependency
rag_pipeline = RAGPipeline()

# --- Routes ---
@app.get("/")
async def root():
    return {"message": "Welcome to the Physical AI Chatbot API. Docs at /docs"}

@app.get("/health")
async def health_check():
    return {"status": "ok", "environment": os.getenv("ENVIRONMENT", "dev")}

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """
    Main chat endpoint. Receives user query + history + optional selected text.
    1. Retrieve relevant chunks from Qdrant based on the last user message.
    2. Format prompt for OpenAI.
    3. Generate response.
    """
    try:
        # Last message is the user question
        user_query = request.messages[-1].content
        
        # Convert Pydantic models to dicts for history
        history = [msg.model_dump() for msg in request.messages[:-1]]
        
        # Call RAG Pipeline
        reply = rag_pipeline.answer_question(
            question=user_query,
            history=history,
            selected_text=request.selected_text
        )

        return ChatResponse(
            reply=reply,
            sources=[] # Optional: extract sources from RAG if needed
        )
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# --- Run ---
if __name__ == "__main__":
    port = int(os.getenv("API_PORT", 8000))
    host = os.getenv("API_HOST", "0.0.0.0")
    uvicorn.run("main:app", host=host, port=port, reload=True)
