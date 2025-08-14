from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from pydantic import BaseModel, Field

from app.deps import get_db, get_current_user
from app.db.models import User, Testimonial

router = APIRouter()

class TestimonialCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    job_title: str = Field(None, max_length=100)
    company: str = Field(None, max_length=100)
    rating: int = Field(..., ge=1, le=5)
    review: str = Field(..., min_length=10, max_length=1000)
    achievement: str = Field(None, max_length=200)

class TestimonialResponse(BaseModel):
    id: int
    name: str
    job_title: str = None
    company: str = None
    rating: int
    review: str
    achievement: str = None
    is_featured: bool
    created_at: datetime

    class Config:
        from_attributes = True

@router.get("/", response_model=List[TestimonialResponse])
async def get_approved_testimonials(
    limit: int = 10,
    featured_only: bool = False,
    db: Session = Depends(get_db)
):
    """Get approved testimonials for public display"""
    query = db.query(Testimonial).filter(Testimonial.is_approved == True)
    
    if featured_only:
        query = query.filter(Testimonial.is_featured == True)
    
    testimonials = query.order_by(Testimonial.created_at.desc()).limit(limit).all()
    return testimonials

@router.post("/", response_model=TestimonialResponse)
async def create_testimonial(
    testimonial_data: TestimonialCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new testimonial (requires authentication)"""
    
    # Check if user already has a testimonial
    existing = db.query(Testimonial).filter(
        Testimonial.user_id == current_user.id
    ).first()
    
    if existing:
        raise HTTPException(
            status_code=400,
            detail="You have already submitted a testimonial. Contact support to update it."
        )
    
    testimonial = Testimonial(
        user_id=current_user.id,
        name=testimonial_data.name,
        job_title=testimonial_data.job_title,
        company=testimonial_data.company,
        rating=testimonial_data.rating,
        review=testimonial_data.review,
        achievement=testimonial_data.achievement,
        is_approved=False,  # Requires admin approval
        is_featured=False
    )
    
    db.add(testimonial)
    db.commit()
    db.refresh(testimonial)
    
    return testimonial

@router.get("/my-testimonial", response_model=TestimonialResponse)
async def get_my_testimonial(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get current user's testimonial"""
    testimonial = db.query(Testimonial).filter(
        Testimonial.user_id == current_user.id
    ).first()
    
    if not testimonial:
        raise HTTPException(status_code=404, detail="No testimonial found")
    
    return testimonial

@router.get("/admin/pending", response_model=List[TestimonialResponse])
async def get_pending_testimonials(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get pending testimonials for admin approval"""
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    testimonials = db.query(Testimonial).filter(
        Testimonial.is_approved == False
    ).order_by(Testimonial.created_at.desc()).all()
    
    return testimonials

@router.put("/admin/{testimonial_id}/approve")
async def approve_testimonial(
    testimonial_id: int,
    featured: bool = False,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Approve a testimonial (admin only)"""
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    testimonial = db.query(Testimonial).filter(
        Testimonial.id == testimonial_id
    ).first()
    
    if not testimonial:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    
    testimonial.is_approved = True
    testimonial.is_featured = featured
    
    db.commit()
    
    return {"message": "Testimonial approved successfully"}

@router.delete("/admin/{testimonial_id}")
async def delete_testimonial(
    testimonial_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a testimonial (admin only)"""
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    testimonial = db.query(Testimonial).filter(
        Testimonial.id == testimonial_id
    ).first()
    
    if not testimonial:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    
    db.delete(testimonial)
    db.commit()
    
    return {"message": "Testimonial deleted successfully"}
