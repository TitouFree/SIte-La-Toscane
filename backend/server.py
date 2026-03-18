from fastapi import FastAPI, APIRouter, HTTPException, Depends, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import resend


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend configuration
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', 'grassi.nadia31@orange.fr')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'LaToscaneAdmin2024')

# Create the main app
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


class Reservation(BaseModel):
    """Model for reservation submissions"""
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=1, max_length=20)
    guests: int = Field(..., ge=1, le=50)
    date: str = Field(..., min_length=1)
    time: str = Field(..., min_length=1)
    message: Optional[str] = Field(default=None, max_length=2000)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = Field(default="pending")  # pending, confirmed, cancelled


class ReservationCreate(BaseModel):
    """Model for creating a new reservation"""
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=1, max_length=20)
    guests: int = Field(..., ge=1, le=50)
    date: str = Field(..., min_length=1)
    time: str = Field(..., min_length=1)
    message: Optional[str] = Field(default=None, max_length=2000)


class ReservationResponse(BaseModel):
    """Response model for reservation"""
    id: str
    name: str
    email: str
    phone: str
    guests: int
    date: str
    time: str
    message: Optional[str]
    created_at: str
    status: str


class AdminLogin(BaseModel):
    """Model for admin login"""
    password: str


class AdminLoginResponse(BaseModel):
    """Response for admin login"""
    success: bool
    token: Optional[str] = None
    message: str


# ==========================================
# HELPER FUNCTIONS
# ==========================================

async def send_reservation_notification(reservation: Reservation):
    """Send email notification for new reservation"""
    try:
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #FFFBEB;">
            <div style="max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; border: 2px solid #C2410C;">
                <h1 style="color: #C2410C; margin-bottom: 20px;">🍕 Nouvelle Réservation - La Toscane</h1>
                
                <div style="background: #FEF3C7; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <h2 style="color: #92400E; margin-top: 0;">Détails de la réservation</h2>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px 0; color: #78716C;"><strong>Nom :</strong></td>
                            <td style="padding: 8px 0; color: #44403C;">{reservation.name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #78716C;"><strong>Email :</strong></td>
                            <td style="padding: 8px 0; color: #44403C;">{reservation.email}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #78716C;"><strong>Téléphone :</strong></td>
                            <td style="padding: 8px 0; color: #44403C;">{reservation.phone}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #78716C;"><strong>Nombre de personnes :</strong></td>
                            <td style="padding: 8px 0; color: #44403C;">{reservation.guests}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #78716C;"><strong>Date :</strong></td>
                            <td style="padding: 8px 0; color: #44403C;">{reservation.date}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #78716C;"><strong>Heure :</strong></td>
                            <td style="padding: 8px 0; color: #44403C;">{reservation.time}</td>
                        </tr>
                    </table>
                </div>
                
                {f'<div style="background: #F5F5F4; padding: 15px; border-radius: 8px; margin-bottom: 20px;"><strong style="color: #78716C;">Message :</strong><p style="color: #44403C; margin: 10px 0 0 0;">{reservation.message}</p></div>' if reservation.message else ''}
                
                <p style="color: #78716C; font-size: 12px; margin-top: 20px;">
                    Réservation reçue le {reservation.created_at.strftime('%d/%m/%Y à %H:%M')}
                </p>
            </div>
        </body>
        </html>
        """
        
        params = {
            "from": SENDER_EMAIL,
            "to": [NOTIFICATION_EMAIL],
            "subject": f"🍕 Nouvelle réservation - {reservation.name} ({reservation.guests} pers.) - {reservation.date}",
            "html": html_content
        }
        
        # Run sync SDK in thread to keep FastAPI non-blocking
        email = await asyncio.to_thread(resend.Emails.send, params)
        logging.info(f"Reservation notification sent: {email.get('id')}")
        return True
    except Exception as e:
        logging.error(f"Failed to send reservation notification: {str(e)}")
        return False


def verify_admin_password(password: str) -> bool:
    """Verify admin password"""
    return password == ADMIN_PASSWORD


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
    """Submit a contact form message."""
    try:
        message_obj = ContactMessage(**input.model_dump())
        doc = message_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.contact_messages.insert_one(doc)
        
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
    """Get all contact messages (for admin use)."""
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


# ==========================================
# RESERVATION ROUTES
# ==========================================

@api_router.post("/reservations", response_model=ReservationResponse)
async def create_reservation(input: ReservationCreate):
    """Submit a new reservation and send email notification."""
    try:
        reservation_obj = Reservation(**input.model_dump())
        doc = reservation_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.reservations.insert_one(doc)
        
        # Send email notification (don't block if it fails)
        asyncio.create_task(send_reservation_notification(reservation_obj))
        
        return ReservationResponse(
            id=doc['id'],
            name=doc['name'],
            email=doc['email'],
            phone=doc['phone'],
            guests=doc['guests'],
            date=doc['date'],
            time=doc['time'],
            message=doc['message'],
            created_at=doc['created_at'],
            status=doc['status']
        )
    except Exception as e:
        logging.error(f"Error creating reservation: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la création de la réservation")


@api_router.get("/reservations", response_model=List[ReservationResponse])
async def get_reservations():
    """Get all reservations (for admin use)."""
    reservations = await db.reservations.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    
    return [
        ReservationResponse(
            id=res['id'],
            name=res['name'],
            email=res['email'],
            phone=res['phone'],
            guests=res['guests'],
            date=res['date'],
            time=res['time'],
            message=res.get('message'),
            created_at=res['created_at'],
            status=res.get('status', 'pending')
        )
        for res in reservations
    ]


@api_router.patch("/reservations/{reservation_id}/status")
async def update_reservation_status(reservation_id: str, status: str):
    """Update reservation status (confirmed, cancelled)."""
    if status not in ['pending', 'confirmed', 'cancelled']:
        raise HTTPException(status_code=400, detail="Statut invalide")
    
    result = await db.reservations.update_one(
        {"id": reservation_id},
        {"$set": {"status": status}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Réservation non trouvée")
    
    return {"status": "success", "message": f"Réservation mise à jour: {status}"}


@api_router.delete("/reservations/{reservation_id}")
async def delete_reservation(reservation_id: str):
    """Delete a reservation."""
    result = await db.reservations.delete_one({"id": reservation_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Réservation non trouvée")
    
    return {"status": "success", "message": "Réservation supprimée"}


# ==========================================
# ADMIN ROUTES
# ==========================================

@api_router.post("/admin/login", response_model=AdminLoginResponse)
async def admin_login(input: AdminLogin):
    """Admin login with password."""
    if verify_admin_password(input.password):
        # Simple token (in production, use JWT)
        token = str(uuid.uuid4())
        return AdminLoginResponse(
            success=True,
            token=token,
            message="Connexion réussie"
        )
    else:
        return AdminLoginResponse(
            success=False,
            token=None,
            message="Mot de passe incorrect"
        )


@api_router.post("/admin/verify")
async def admin_verify(input: AdminLogin):
    """Verify admin password."""
    return {"valid": verify_admin_password(input.password)}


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
