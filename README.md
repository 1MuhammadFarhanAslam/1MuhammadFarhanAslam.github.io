# Physical AI & Humanoid Robotics Textbook with RAG Chatbot

This project is a unified repository containing the Docusaurus-based textbook and a FastAPI backend for the AI chatbot.

## Prerequisites

- **Node.js** (v18+)
- **Python** (3.10+)
- **NVIDIA GPU** (Optional, for local LLM/Qdrant, otherwise use cloud APIs)

## Setup

### 1. Backend Setup (The Brain)

Navigate to the `backend` directory:
```bash
cd backend
```

Create a virtual environment and install dependencies:
```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# Mac/Linux
source .venv/bin/activate

pip install -r requirements.txt
```

**Configuration:**
Copy `.env.example` to `.env` and fill in your API keys:
```bash
cp .env.example .env
```
- `OPENAI_API_KEY`: Required for embeddings and chat.
- `QDRANT_URL`: URL to your Qdrant instance (or local).
- `QDRANT_API_KEY`: If using Qdrant Cloud.

**Ingest Data:**
Run the ingestion script to populate the vector database with the book content:
```bash
python ingest.py
```

**Run the Server:**
```bash
python main.py
```
The API will be available at `http://localhost:8000`. API Docs at `http://localhost:8000/docs`.

### 2. Frontend Setup (The Book)

Navigate to the `frontend` directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

**Run the Development Server:**
```bash
npm start
```
The book will open at `http://localhost:3000`.

## Features

- **Interactive Chatbot:** Click the "Ask AI" button in the bottom right to chat about the book content.
- **Context-Aware:** Highlight any text in the book, then open the chat. The AI will know what you are looking at!
- **RAG Pipeline:** The backend uses Qdrant to retrieve relevant sections of the book to answer user questions accurately.

## Deployment

### Frontend (GitHub Pages)
Update `docusaurus.config.ts` with your GitHub repo details, then run:
```bash
npm run deploy
```

### Backend (Render / Railway / AWS)
Deploy the `backend` folder as a Python service. Set the environment variables in your cloud provider.
