from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import uuid
from datetime import datetime
from database import MongoDB
from services.openrouter import OpenRouterService

app = FastAPI(title="Kritika Jain Portfolio API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
db = MongoDB()
ai_service = OpenRouterService()

# Resume context for AI
RESUME_CONTEXT = """
Kritika Jain is a Full-Stack Developer specializing in MERN stack with AI integration.
- Email: jainkritika2020@gmail.com
- Phone: +91 8595473503
- GitHub: https://github.com/kritikajain14
- LinkedIn: https://www.linkedin.com/in/kritika-jain-b89334234

Skills:
- Frontend: React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS
- Backend: Node.js, Express.js, RESTful APIs, MongoDB
- Languages: JavaScript, C++
- Tools: Git, GitHub, JWT, OAuth, Agile Methodology

Projects:
1. MIND CARE - AI-Powered Mental Health Companion using MERN with Gemini AI
2. ELEGANCE - Perfume E-Commerce with multi-vendor support

Experience:
- Web Development Intern at Dynamix Networks (Sep 2025 - Dec 2025)
- Software Engineering Job Simulation at Quantium (Feb 2026)

Education: B.Tech ECE at GGSIPU (2022-2026)

Achievements:
- Delivered 2+ full-stack AI integrated projects
- Improved user engagement by 40%
- Agile workflow collaboration
- Exploring AI + Web intelligent systems
"""

class ChatMessage(BaseModel):
    message: str
    session_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    session_id: str

@app.post("/api/chat", response_model=ChatResponse)
async def chat(chat_message: ChatMessage):
    try:
        # Generate or use existing session ID
        session_id = chat_message.session_id or str(uuid.uuid4())
        
        # Get chat history from database
        history = await db.get_chat_history(session_id)
        
        # Prepare messages with context
        messages = [
            {"role": "system", "content": f"You are Kritika Jain's AI assistant. Use this context to answer questions: {RESUME_CONTEXT}"},
            *history[-10:],  # Last 10 messages for context
            {"role": "user", "content": chat_message.message}
        ]
        
        # Get AI response
        ai_response = await ai_service.get_response(messages)
        
        # Save to database
        await db.save_message(session_id, "user", chat_message.message)
        await db.save_message(session_id, "assistant", ai_response)
        
        return ChatResponse(response=ai_response, session_id=session_id)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

@app.get("/")
async def root():
    return {"message": "Backend is running successfully 🚀"}