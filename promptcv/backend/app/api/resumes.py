from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, Dict, Any
from app.db.session import get_db
from app.db.models import Resume, User
from app.core.ai_utils import select_model, generate_resume
from app.core.security import get_current_user
import json

router = APIRouter()

class ResumeCreate(BaseModel):
    data: Dict[str, Any]

class ResumeUpdate(BaseModel):
    data: Dict[str, Any]

class AIGenerateRequest(BaseModel):
    task: str
    content: str
    context: Optional[str] = None

@router.post("/generate")
def generate_resume_api(request: AIGenerateRequest, current_user: User = Depends(get_current_user)):
    try:
        # For demo purposes, return a mock AI response
        # In production, you would call the actual OpenAI API
        
        if request.task == "improve_summary":
            return {
                "generated_content": f"Enhanced version: {request.content} - Professional with proven expertise and strong communication skills.",
                "suggestions": [
                    "Add specific achievements",
                    "Include relevant keywords",
                    "Quantify your impact"
                ]
            }
        elif request.task == "spell_check":
            return {
                "generated_content": request.content,  # In production, this would be spell-checked
                "corrections": []
            }
        else:
            return {
                "generated_content": f"AI-enhanced: {request.content}",
                "suggestions": ["Consider adding more details", "Use action verbs"]
            }
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI generation failed: {str(e)}")

@router.get("")
def list_resumes(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    resumes = db.query(Resume).filter(Resume.user_id == current_user.id).all()
    return [
        {
            "id": resume.id,
            "created_at": resume.created_at,
            "updated_at": resume.updated_at,
            "data": json.loads(resume.data) if resume.data else {}
        }
        for resume in resumes
    ]

@router.post("")
def create_resume(resume_data: ResumeCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    resume = Resume(
        user_id=current_user.id,
        data=json.dumps(resume_data.data)
    )
    db.add(resume)
    db.commit()
    db.refresh(resume)
    
    return {
        "id": resume.id,
        "message": "Resume created successfully",
        "data": resume_data.data
    }

@router.put("/{resume_id}")
def update_resume(resume_id: int, resume_data: ResumeUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == current_user.id
    ).first()
    
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    resume.data = json.dumps(resume_data.data)
    db.commit()
    
    return {
        "id": resume.id,
        "message": "Resume updated successfully",
        "data": resume_data.data
    }

@router.delete("/{resume_id}")
def delete_resume(resume_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == current_user.id
    ).first()
    
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    db.delete(resume)
    db.commit()
    
    return {"message": "Resume deleted successfully"}
