from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
import json

from app.deps import get_db, get_current_user
from app.db.models import User, Resume, CoverLetter
from app.core.cover_letter_ai import cover_letter_generator

router = APIRouter(prefix="/cover-letter", tags=["AI Cover Letter"])

# Pydantic models
class CoverLetterRequest(BaseModel):
    resume_id: Optional[int] = None
    job_title: str
    company_name: str
    job_description: str
    tone: str = "formal"  # formal, casual, creative
    industry: Optional[str] = None

class JobAnalysisRequest(BaseModel):
    job_description: str

class CoverLetterResponse(BaseModel):
    success: bool
    data: Any
    message: str

class CoverLetterUpdateRequest(BaseModel):
    content: str
    tone: Optional[str] = None
    industry: Optional[str] = None

@router.post("/analyze-job", response_model=CoverLetterResponse)
async def analyze_job_description(
    request: JobAnalysisRequest,
    current_user: User = Depends(get_current_user)
):
    """Analyze job description to extract key requirements and insights"""
    try:
        analysis = await cover_letter_generator.analyze_job_description(request.job_description)
        
        return CoverLetterResponse(
            success=True,
            data=analysis,
            message="Job description analyzed successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to analyze job description: {str(e)}")

@router.post("/generate", response_model=CoverLetterResponse)
async def generate_cover_letter(
    request: CoverLetterRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Generate a personalized cover letter"""
    try:
        # Get resume data if resume_id provided
        resume_data = {}
        if request.resume_id:
            resume = db.query(Resume).filter(
                Resume.id == request.resume_id,
                Resume.user_id == current_user.id
            ).first()
            
            if not resume:
                raise HTTPException(status_code=404, detail="Resume not found")
            
            resume_data = json.loads(resume.data)
        
        # Generate cover letter
        cover_letter_content = await cover_letter_generator.generate_cover_letter(
            resume_data=resume_data,
            job_title=request.job_title,
            company_name=request.company_name,
            job_description=request.job_description,
            tone=request.tone,
            industry=request.industry
        )
        
        # Save to database
        saved_cover_letter = await cover_letter_generator.save_cover_letter(
            db=db,
            user_id=current_user.id,
            resume_id=request.resume_id,
            job_title=request.job_title,
            company_name=request.company_name,
            job_description=request.job_description,
            tone=request.tone,
            industry=request.industry or "general",
            content=cover_letter_content
        )
        
        return CoverLetterResponse(
            success=True,
            data={
                "id": saved_cover_letter.id,
                "content": cover_letter_content,
                "job_title": request.job_title,
                "company_name": request.company_name,
                "tone": request.tone,
                "industry": request.industry,
                "created_at": saved_cover_letter.created_at
            },
            message="Cover letter generated successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate cover letter: {str(e)}")

@router.get("/", response_model=CoverLetterResponse)
async def get_cover_letters(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all cover letters for the current user"""
    try:
        cover_letters = db.query(CoverLetter).filter(
            CoverLetter.user_id == current_user.id
        ).order_by(CoverLetter.created_at.desc()).all()
        
        return CoverLetterResponse(
            success=True,
            data={
                "cover_letters": [
                    {
                        "id": cl.id,
                        "job_title": cl.job_title,
                        "company_name": cl.company_name,
                        "tone": cl.tone,
                        "industry": cl.industry,
                        "content": cl.content,
                        "created_at": cl.created_at,
                        "updated_at": cl.updated_at
                    }
                    for cl in cover_letters
                ]
            },
            message="Cover letters retrieved successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get cover letters: {str(e)}")

@router.get("/{cover_letter_id}", response_model=CoverLetterResponse)
async def get_cover_letter(
    cover_letter_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific cover letter"""
    try:
        cover_letter = db.query(CoverLetter).filter(
            CoverLetter.id == cover_letter_id,
            CoverLetter.user_id == current_user.id
        ).first()
        
        if not cover_letter:
            raise HTTPException(status_code=404, detail="Cover letter not found")
        
        return CoverLetterResponse(
            success=True,
            data={
                "id": cover_letter.id,
                "job_title": cover_letter.job_title,
                "company_name": cover_letter.company_name,
                "job_description": cover_letter.job_description,
                "tone": cover_letter.tone,
                "industry": cover_letter.industry,
                "content": cover_letter.content,
                "created_at": cover_letter.created_at,
                "updated_at": cover_letter.updated_at
            },
            message="Cover letter retrieved successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get cover letter: {str(e)}")

@router.put("/{cover_letter_id}", response_model=CoverLetterResponse)
async def update_cover_letter(
    cover_letter_id: int,
    request: CoverLetterUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a cover letter"""
    try:
        cover_letter = db.query(CoverLetter).filter(
            CoverLetter.id == cover_letter_id,
            CoverLetter.user_id == current_user.id
        ).first()
        
        if not cover_letter:
            raise HTTPException(status_code=404, detail="Cover letter not found")
        
        # Update fields
        cover_letter.content = request.content
        if request.tone:
            cover_letter.tone = request.tone
        if request.industry:
            cover_letter.industry = request.industry
        
        db.commit()
        db.refresh(cover_letter)
        
        return CoverLetterResponse(
            success=True,
            data={
                "id": cover_letter.id,
                "content": cover_letter.content,
                "tone": cover_letter.tone,
                "industry": cover_letter.industry,
                "updated_at": cover_letter.updated_at
            },
            message="Cover letter updated successfully"
        )
    
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to update cover letter: {str(e)}")

@router.delete("/{cover_letter_id}")
async def delete_cover_letter(
    cover_letter_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a cover letter"""
    try:
        cover_letter = db.query(CoverLetter).filter(
            CoverLetter.id == cover_letter_id,
            CoverLetter.user_id == current_user.id
        ).first()
        
        if not cover_letter:
            raise HTTPException(status_code=404, detail="Cover letter not found")
        
        db.delete(cover_letter)
        db.commit()
        
        return {
            "success": True,
            "message": "Cover letter deleted successfully"
        }
    
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to delete cover letter: {str(e)}")

@router.post("/regenerate/{cover_letter_id}", response_model=CoverLetterResponse)
async def regenerate_cover_letter(
    cover_letter_id: int,
    tone: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Regenerate a cover letter with different tone or updated content"""
    try:
        cover_letter = db.query(CoverLetter).filter(
            CoverLetter.id == cover_letter_id,
            CoverLetter.user_id == current_user.id
        ).first()
        
        if not cover_letter:
            raise HTTPException(status_code=404, detail="Cover letter not found")
        
        # Get resume data if available
        resume_data = {}
        if cover_letter.resume_id:
            resume = db.query(Resume).filter(Resume.id == cover_letter.resume_id).first()
            if resume:
                resume_data = json.loads(resume.data)
        
        # Use provided tone or keep existing
        new_tone = tone or cover_letter.tone
        
        # Regenerate cover letter
        new_content = await cover_letter_generator.generate_cover_letter(
            resume_data=resume_data,
            job_title=cover_letter.job_title,
            company_name=cover_letter.company_name,
            job_description=cover_letter.job_description,
            tone=new_tone,
            industry=cover_letter.industry
        )
        
        # Update cover letter
        cover_letter.content = new_content
        cover_letter.tone = new_tone
        
        db.commit()
        db.refresh(cover_letter)
        
        return CoverLetterResponse(
            success=True,
            data={
                "id": cover_letter.id,
                "content": new_content,
                "tone": new_tone,
                "updated_at": cover_letter.updated_at
            },
            message="Cover letter regenerated successfully"
        )
    
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to regenerate cover letter: {str(e)}")

@router.get("/templates/industry/{industry}")
async def get_industry_template(
    industry: str,
    tone: str = "formal",
    current_user: User = Depends(get_current_user)
):
    """Get industry-specific cover letter template"""
    try:
        template = await cover_letter_generator.get_industry_template(industry, tone)
        
        return {
            "success": True,
            "data": template,
            "message": f"Industry template for {industry} retrieved successfully"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get industry template: {str(e)}")

@router.get("/tones/available")
async def get_available_tones():
    """Get list of available cover letter tones"""
    return {
        "success": True,
        "data": {
            "tones": [
                {
                    "value": "formal",
                    "label": "Formal",
                    "description": "Professional and traditional tone suitable for corporate environments"
                },
                {
                    "value": "casual", 
                    "label": "Casual",
                    "description": "Friendly and approachable tone for modern workplaces"
                },
                {
                    "value": "creative",
                    "label": "Creative", 
                    "description": "Innovative and expressive tone for creative industries"
                }
            ]
        },
        "message": "Available tones retrieved successfully"
    }
