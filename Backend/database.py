from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

class MongoDB:
    def __init__(self):
        self.client = None
        self.db = None
        self.connect()

    def connect(self):
        """Connect to MongoDB"""
        try:
            mongo_url = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
            db_name = os.getenv("DATABASE_NAME", "kritika_portfolio")
            
            self.client = AsyncIOMotorClient(mongo_url)
            self.db = self.client[db_name]
            print("Connected to MongoDB")
        except Exception as e:
            print(f"Failed to connect to MongoDB: {e}")

    async def save_message(self, session_id: str, role: str, content: str):
        """Save a chat message to database"""
        collection = self.db.chat_history
        message = {
            "session_id": session_id,
            "role": role,
            "content": content,
            "timestamp": datetime.now()
        }
        await collection.insert_one(message)

    async def get_chat_history(self, session_id: str, limit: int = 50):
        """Get chat history for a session"""
        collection = self.db.chat_history
        cursor = collection.find({"session_id": session_id}).sort("timestamp", -1).limit(limit)
        messages = await cursor.to_list(length=limit)
        # Reverse to get chronological order
        messages.reverse()
        return [{"role": m["role"], "content": m["content"]} for m in messages]

    async def clear_session(self, session_id: str):
        """Clear chat history for a session"""
        collection = self.db.chat_history
        await collection.delete_many({"session_id": session_id})