from fastapi import APIRouter, Depends, HTTPException, UploadFile
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.db.models import Template, User
from app.core.security import get_current_user

router = APIRouter()

@router.get("")
def list_templates(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    # ...existing code...
    pass

@router.post("/upload")
def upload_template(file: UploadFile, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    # ...existing code...
    pass
