from fastapi import APIRouter, Depends, HTTPException, status, Response, Request
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.db.session import get_db
from app.db.models import User
from app.core.security import verify_password, create_access_token, get_password_hash, get_current_user
from app.core.activity_logger import ActivityLogger
from app.core.settings_service import SettingsService
import secrets
import os
from typing import List, Optional

router = APIRouter()

class UserCreate(BaseModel):
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class ForgotPasswordRequest(BaseModel):
    email: str

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str

class UserResponse(BaseModel):
    id: int
    email: str
    is_admin: bool
    is_premium: bool

@router.post("/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    # Check if new user registration is enabled
    settings_service = SettingsService(db)
    allow_registration = settings_service.get_setting("allow_registration", default=True)
    
    if not allow_registration:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="New user registration is currently disabled"
        )
    
    # Check if user already exists
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    db_user = User(
        email=user.email,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    # Log user registration activity
    ActivityLogger.log_user_registration(db, db_user.id, db_user.email)
    
    return UserResponse(
        id=db_user.id,
        email=db_user.email,
        is_admin=db_user.is_admin,
        is_premium=db_user.is_premium
    )

@router.post("/login")
def login(user: UserLogin, response: Response, db: Session = Depends(get_db)):
    # Authenticate user
    db_user = db.query(User).filter(User.email == user.email).first()
    if not db_user or not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    # Create access token
    access_token = create_access_token(data={"sub": str(db_user.id)})
    
    # Set HTTP-only cookie
    response.set_cookie(
        key="access_token",
        value=f"Bearer {access_token}",
        httponly=True,
        secure=False,  # Set to True in production with HTTPS
        samesite="lax"
    )
    
    # Log user login activity
    ActivityLogger.log_user_login(db, db_user.id, db_user.email)
    
    return {
        "message": "Login successful",
        "user": UserResponse(
            id=db_user.id,
            email=db_user.email,
            is_admin=db_user.is_admin,
            is_premium=db_user.is_premium
        )
    }

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return UserResponse(
        id=current_user.id,
        email=current_user.email,
        is_admin=current_user.is_admin,
        is_premium=current_user.is_premium
    )

@router.post("/logout")
def logout(response: Response):
    response.delete_cookie(key="access_token")
    return {"message": "Logged out successfully"}

@router.post("/forgot-password")
def forgot_password(request: ForgotPasswordRequest, db: Session = Depends(get_db)):
    # Find user by email
    user = db.query(User).filter(User.email == request.email).first()
    if not user:
        # Don't reveal if email exists or not for security
        return {"message": "If the email exists, you will receive reset instructions."}
    
    # Generate reset token
    reset_token = secrets.token_urlsafe(32)
    
    # Set token expiry (1 hour from now)
    from datetime import datetime, timedelta
    expires_at = datetime.utcnow() + timedelta(hours=1)
    
    # Update user with reset token
    user.reset_token = reset_token
    user.reset_token_expires = expires_at
    db.commit()
    
    # In a real application, you would send an email here
    # For demo purposes, we'll just return success
    try:
        # Demo email sending (would be replaced with actual email service)
        send_reset_email(user.email, reset_token)
    except Exception as e:
        print(f"Email sending failed: {e}")
        # Continue anyway for demo purposes
    
    return {"message": "If the email exists, you will receive reset instructions."}

@router.post("/reset-password")
def reset_password(request: ResetPasswordRequest, db: Session = Depends(get_db)):
    # Find user by reset token
    user = db.query(User).filter(User.reset_token == request.token).first()
    if not user:
        raise HTTPException(
            status_code=400,
            detail="Invalid reset token"
        )
    
    # Check if token has expired
    from datetime import datetime
    if user.reset_token_expires < datetime.utcnow():
        raise HTTPException(
            status_code=400,
            detail="Reset token has expired"
        )
    
    # Update password
    user.hashed_password = get_password_hash(request.new_password)
    user.reset_token = None
    user.reset_token_expires = None
    db.commit()
    
    return {"message": "Password reset successful"}

def send_reset_email(email: str, token: str):
    """
    Demo function for sending reset email.
    In production, replace with actual email service (SendGrid, SES, etc.)
    """
    print(f"Demo: Sending password reset email to {email}")
    print(f"Demo: Reset token: {token}")
    print(f"Demo: Reset URL would be: http://localhost:5173/reset-password?token={token}")
    
    # Uncomment and configure for actual email sending:
    # try:
    #     smtp_server = "your-smtp-server.com"
    #     smtp_port = 587
    #     smtp_username = "your-email@domain.com"
    #     smtp_password = "your-password"
    #     
    #     msg = MimeMultipart()
    #     msg['From'] = smtp_username
    #     msg['To'] = email
    #     msg['Subject'] = "Password Reset - PromptCV"
    #     
    #     body = f"""
    #     Hello,
    #     
    #     You requested a password reset for your PromptCV account.
    #     Click the link below to reset your password:
    #     
    #     http://localhost:5173/reset-password?token={token}
    #     
    #     This link will expire in 1 hour.
    #     
    #     If you didn't request this reset, please ignore this email.
    #     
    #     Best regards,
    #     PromptCV Team
    #     """
    #     
    #     msg.attach(MimeText(body, 'plain'))
    #     
    #     server = smtplib.SMTP(smtp_server, smtp_port)
    #     server.starttls()
    #     server.login(smtp_username, smtp_password)
    #     text = msg.as_string()
    #     server.sendmail(smtp_username, email, text)
    #     server.quit()
    # except Exception as e:
    #     raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")

# Social Login Endpoints
@router.get("/google")
async def google_login():
    """
    Redirect to Google OAuth2 authorization endpoint.
    In production, configure with actual Google OAuth2 credentials.
    """
    # Demo implementation - in production, use actual Google OAuth2
    google_auth_url = "https://accounts.google.com/oauth/authorize"
    client_id = os.getenv("GOOGLE_CLIENT_ID", "your-google-client-id")
    redirect_uri = os.getenv("GOOGLE_REDIRECT_URI", "http://localhost:8000/api/auth/google/callback")
    scope = "openid email profile"
    
    auth_url = f"{google_auth_url}?client_id={client_id}&redirect_uri={redirect_uri}&scope={scope}&response_type=code&access_type=offline"
    
    # For demo purposes, return info instead of redirecting
    return {
        "message": "Google OAuth2 would redirect here in production",
        "auth_url": auth_url,
        "note": "Configure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET environment variables"
    }

@router.get("/google/callback")
async def google_callback(code: str, response: Response, db: Session = Depends(get_db)):
    """
    Handle Google OAuth2 callback.
    In production, exchange code for access token and get user info.
    """
    try:
        # Demo implementation - in production, exchange code for tokens
        # and fetch user information from Google API
        
        # For demo, create or login a demo Google user
        demo_email = "google.demo@promptcv.in"
        user = db.query(User).filter(User.email == demo_email).first()
        
        if not user:
            # Create new user from Google OAuth
            user = User(
                email=demo_email,
                hashed_password=get_password_hash("google_oauth_user"),
                is_admin=False,
                is_premium=False
            )
            db.add(user)
            db.commit()
            db.refresh(user)
        
        # Create access token
        access_token = create_access_token(data={"sub": str(user.id)})
        
        # Set HTTP-only cookie
        response.set_cookie(
            key="access_token",
            value=f"Bearer {access_token}",
            httponly=True,
            secure=False,  # Set to True in production with HTTPS
            samesite="lax"
        )
        
        # Redirect to frontend Home page
        return RedirectResponse(url="http://localhost:5173/")
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Google login failed: {str(e)}")

@router.get("/linkedin")
async def linkedin_login():
    """
    Redirect to LinkedIn OAuth2 authorization endpoint.
    In production, configure with actual LinkedIn OAuth2 credentials.
    """
    # Demo implementation - in production, use actual LinkedIn OAuth2
    linkedin_auth_url = "https://www.linkedin.com/oauth/v2/authorization"
    client_id = os.getenv("LINKEDIN_CLIENT_ID", "your-linkedin-client-id")
    redirect_uri = os.getenv("LINKEDIN_REDIRECT_URI", "http://localhost:8000/api/auth/linkedin/callback")
    scope = "r_liteprofile r_emailaddress"
    
    auth_url = f"{linkedin_auth_url}?client_id={client_id}&redirect_uri={redirect_uri}&scope={scope}&response_type=code"
    
    # For demo purposes, return info instead of redirecting
    return {
        "message": "LinkedIn OAuth2 would redirect here in production",
        "auth_url": auth_url,
        "note": "Configure LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET environment variables"
    }

@router.get("/linkedin/callback")
async def linkedin_callback(code: str, response: Response, db: Session = Depends(get_db)):
    """
    Handle LinkedIn OAuth2 callback.
    In production, exchange code for access token and get user info.
    """
    try:
        # Demo implementation - in production, exchange code for tokens
        # and fetch user information from LinkedIn API
        
        # For demo, create or login a demo LinkedIn user
        demo_email = "linkedin.demo@promptcv.in"
        user = db.query(User).filter(User.email == demo_email).first()
        
        if not user:
            # Create new user from LinkedIn OAuth
            user = User(
                email=demo_email,
                hashed_password=get_password_hash("linkedin_oauth_user"),
                is_admin=False,
                is_premium=False
            )
            db.add(user)
            db.commit()
            db.refresh(user)
        
        # Create access token
        access_token = create_access_token(data={"sub": str(user.id)})
        
        # Set HTTP-only cookie
        response.set_cookie(
            key="access_token",
            value=f"Bearer {access_token}",
            httponly=True,
            secure=False,  # Set to True in production with HTTPS
            samesite="lax"
        )
        
        # Redirect to frontend Home page
        return RedirectResponse(url="http://localhost:5173/")
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"LinkedIn login failed: {str(e)}")


# Admin User Management Models
class UserUpdate(BaseModel):
    email: Optional[str] = None
    is_admin: Optional[bool] = None
    is_premium: Optional[bool] = None

class AdminUserCreate(BaseModel):
    email: str
    password: str
    is_admin: bool = False
    is_premium: bool = False

# Admin helper function
def get_current_admin_user(current_user: User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )
    return current_user

# Admin User Management Endpoints
@router.get("/admin/users", response_model=List[UserResponse])
def get_all_users(
    db: Session = Depends(get_db),
    admin_user: User = Depends(get_current_admin_user)
):
    """Get all users (admin only)"""
    users = db.query(User).all()
    return [
        UserResponse(
            id=user.id,
            email=user.email,
            is_admin=user.is_admin,
            is_premium=user.is_premium
        ) for user in users
    ]

@router.post("/admin/users", response_model=UserResponse)
def create_user_admin(
    user_data: AdminUserCreate,
    db: Session = Depends(get_db),
    admin_user: User = Depends(get_current_admin_user)
):
    """Create a new user (admin only)"""
    # Check if user already exists
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )
    
    # Create new user
    hashed_password = get_password_hash(user_data.password)
    new_user = User(
        email=user_data.email,
        hashed_password=hashed_password,
        is_admin=user_data.is_admin,
        is_premium=user_data.is_premium
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    # Log user registration activity (admin created)
    ActivityLogger.log_user_registration(db, new_user.id, new_user.email)
    
    return UserResponse(
        id=new_user.id,
        email=new_user.email,
        is_admin=new_user.is_admin,
        is_premium=new_user.is_premium
    )

@router.put("/admin/users/{user_id}", response_model=UserResponse)
def update_user_admin(
    user_id: int,
    user_update: UserUpdate,
    db: Session = Depends(get_db),
    admin_user: User = Depends(get_current_admin_user)
):
    """Update a user (admin only)"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    
    # Update user fields
    if user_update.email is not None:
        # Check if email is already taken by another user
        existing_user = db.query(User).filter(
            User.email == user_update.email,
            User.id != user_id
        ).first()
        if existing_user:
            raise HTTPException(
                status_code=400,
                detail="Email already taken"
            )
        user.email = user_update.email
    
    if user_update.is_admin is not None:
        user.is_admin = user_update.is_admin
    
    if user_update.is_premium is not None:
        user.is_premium = user_update.is_premium
    
    db.commit()
    db.refresh(user)
    
    return UserResponse(
        id=user.id,
        email=user.email,
        is_admin=user.is_admin,
        is_premium=user.is_premium
    )

@router.delete("/admin/users/{user_id}")
def delete_user_admin(
    user_id: int,
    db: Session = Depends(get_db),
    admin_user: User = Depends(get_current_admin_user)
):
    """Delete a user (admin only)"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    
    # Prevent admin from deleting themselves
    if user.id == admin_user.id:
        raise HTTPException(
            status_code=400,
            detail="Cannot delete your own account"
        )
    
    db.delete(user)
    db.commit()
    
    return {"message": "User deleted successfully"}
