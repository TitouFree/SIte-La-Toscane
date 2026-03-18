from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(
    title="La Toscane API",
    description="API pour le site web du restaurant La Toscane",
    version="1.0.0"
)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ==========================================
# MODELS
# ==========================================

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ContactMessage(BaseModel):
    """Model for contact form submissions"""
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=20)
    message: str = Field(..., min_length=1, max_length=2000)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    read: bool = Field(default=False)


class ContactMessageCreate(BaseModel):
    """Model for creating a new contact message"""
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=20)
    message: str = Field(..., min_length=1, max_length=2000)


class ContactMessageResponse(BaseModel):
    """Response model for contact message"""
    id: str
    name: str
    email: str
    phone: Optional[str]
    message: str
    created_at: str
    read: bool


# ==========================================
# ROUTES
# ==========================================

@api_router.get("/")
async def root():
    return {"message": "Bienvenue sur l'API La Toscane"}


@api_router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "La Toscane API"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# ==========================================
# CONTACT ROUTES
# ==========================================

@api_router.post("/contact", response_model=ContactMessageResponse)
async def create_contact_message(input: ContactMessageCreate):
    """
    Submit a contact form message.
    Used for reservations and general inquiries.
    """
    try:
        # Create the message object
        message_obj = ContactMessage(**input.model_dump())
        
        # Prepare document for MongoDB
        doc = message_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        # Insert into database
        await db.contact_messages.insert_one(doc)
        
        # Return response
        return ContactMessageResponse(
            id=doc['id'],
            name=doc['name'],
            email=doc['email'],
            phone=doc['phone'],
            message=doc['message'],
            created_at=doc['created_at'],
            read=doc['read']
        )
    except Exception as e:
        logging.error(f"Error creating contact message: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'envoi du message")


@api_router.get("/contact", response_model=List[ContactMessageResponse])
async def get_contact_messages():
    """
    Get all contact messages (for admin use).
    """
    messages = await db.contact_messages.find({}, {"_id": 0}).to_list(1000)
    
    return [
        ContactMessageResponse(
            id=msg['id'],
            name=msg['name'],
            email=msg['email'],
            phone=msg.get('phone'),
            message=msg['message'],
            created_at=msg['created_at'],
            read=msg.get('read', False)
        )
        for msg in messages
    ]


@api_router.patch("/contact/{message_id}/read")
async def mark_message_as_read(message_id: str):
    """
    Mark a contact message as read.
    """
    result = await db.contact_messages.update_one(
        {"id": message_id},
        {"$set": {"read": True}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Message non trouvé")
    
    return {"status": "success", "message": "Message marqué comme lu"}


@api_router.delete("/contact/{message_id}")
async def delete_contact_message(message_id: str):
    """
    Delete a contact message.
    """
    result = await db.contact_messages.delete_one({"id": message_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Message non trouvé")
    
    return {"status": "success", "message": "Message supprimé"}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
