from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
import json

from app.deps import get_db, get_current_user
from app.db.models import User, Resume, AIOptimization, ATSScore
from app.core.ai_optimization import ai_optimizer

router = APIRouter(prefix="/ai", tags=["AI Optimization"])

# Pydantic models
class BulletPointRequest(BaseModel):
    experience: str
    job_title: str
    industry: Optional[str] = None

class KeywordOptimizationRequest(BaseModel):
    content: str
    industry: str
    target_keywords: Optional[List[str]] = None

class ATSAnalysisRequest(BaseModel):
    resume_data: Dict[str, Any]
    industry: str

class GrammarImprovementRequest(BaseModel):
    content: str

class OptimizationResponse(BaseModel):
    success: bool
    data: Any
    message: str

@router.post("/bullet-points", response_model=OptimizationResponse)
async def generate_bullet_points(
    request: BulletPointRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Generate AI-enhanced bullet points for work experience"""
    try:
        bullet_points = await ai_optimizer.generate_smart_bullet_points(
            request.experience,
            request.job_title,
            request.industry
        )
        
        return OptimizationResponse(
            success=True,
            data={"bullet_points": bullet_points},
            message="Bullet points generated successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate bullet points: {str(e)}")

@router.post("/optimize-keywords", response_model=OptimizationResponse)
async def optimize_keywords(
    request: KeywordOptimizationRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Optimize content with industry-specific keywords"""
    try:
        optimized_content = await ai_optimizer.optimize_keywords(
            request.content,
            request.industry,
            request.target_keywords
        )
        
        return OptimizationResponse(
            success=True,
            data={"optimized_content": optimized_content},
            message="Content optimized successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to optimize keywords: {str(e)}")

@router.post("/ats-analysis", response_model=OptimizationResponse)
async def analyze_ats_compatibility(
    request: ATSAnalysisRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Analyze resume for ATS compatibility and provide score"""
    try:
        ats_analysis = ai_optimizer.calculate_ats_score(
            request.resume_data,
            request.industry
        )
        
        return OptimizationResponse(
            success=True,
            data=ats_analysis,
            message="ATS analysis completed successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to analyze ATS compatibility: {str(e)}")

@router.post("/improve-grammar", response_model=OptimizationResponse)
async def improve_grammar(
    request: GrammarImprovementRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Improve grammar and professional style"""
    try:
        improved_content = await ai_optimizer.improve_grammar_and_style(request.content)
        
        return OptimizationResponse(
            success=True,
            data={"improved_content": improved_content},
            message="Grammar and style improved successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to improve grammar: {str(e)}")

@router.post("/optimize-resume/{resume_id}")
async def optimize_full_resume(
    resume_id: int,
    industry: str,
    optimization_types: List[str],  # ['bullet_points', 'keywords', 'ats_score', 'grammar']
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Perform comprehensive resume optimization"""
    try:
        # Get the resume
        resume = db.query(Resume).filter(
            Resume.id == resume_id,
            Resume.user_id == current_user.id
        ).first()
        
        if not resume:
            raise HTTPException(status_code=404, detail="Resume not found")
        
        resume_data = json.loads(resume.data)
        optimizations = {}
        
        # Perform requested optimizations
        if "bullet_points" in optimization_types and "experience" in resume_data:
            for i, exp in enumerate(resume_data["experience"]):
                if exp.get("description"):
                    bullet_points = await ai_optimizer.generate_smart_bullet_points(
                        exp["description"],
                        exp.get("title", "Professional"),
                        industry
                    )
                    optimizations[f"experience_{i}_bullets"] = bullet_points
                    
                    # Save optimization
                    await ai_optimizer.save_optimization(
                        db, resume_id, "bullet_points",
                        exp["description"], "\n".join(bullet_points)
                    )
        
        if "keywords" in optimization_types:
            # Optimize professional summary
            if resume_data.get("summary"):
                optimized_summary = await ai_optimizer.optimize_keywords(
                    resume_data["summary"], industry
                )
                optimizations["optimized_summary"] = optimized_summary
                
                await ai_optimizer.save_optimization(
                    db, resume_id, "keywords",
                    resume_data["summary"], optimized_summary
                )
        
        if "ats_score" in optimization_types:
            ats_analysis = ai_optimizer.calculate_ats_score(resume_data, industry)
            optimizations["ats_analysis"] = ats_analysis
            
            # Save ATS score
            ats_score = ATSScore(
                resume_id=resume_id,
                overall_score=ats_analysis["overall_score"],
                keyword_score=ats_analysis["keyword_score"],
                format_score=ats_analysis["format_score"],
                readability_score=ats_analysis["readability_score"],
                suggestions=json.dumps(ats_analysis["suggestions"]),
                industry=industry
            )
            db.add(ats_score)
        
        if "grammar" in optimization_types and resume_data.get("summary"):
            improved_summary = await ai_optimizer.improve_grammar_and_style(
                resume_data["summary"]
            )
            optimizations["improved_summary"] = improved_summary
            
            await ai_optimizer.save_optimization(
                db, resume_id, "grammar",
                resume_data["summary"], improved_summary
            )
        
        db.commit()
        
        return {
            "success": True,
            "data": optimizations,
            "message": "Resume optimization completed successfully"
        }
    
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to optimize resume: {str(e)}")

@router.get("/optimization-history/{resume_id}")
async def get_optimization_history(
    resume_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get optimization history for a resume"""
    try:
        # Verify resume ownership
        resume = db.query(Resume).filter(
            Resume.id == resume_id,
            Resume.user_id == current_user.id
        ).first()
        
        if not resume:
            raise HTTPException(status_code=404, detail="Resume not found")
        
        # Get optimization history
        optimizations = db.query(AIOptimization).filter(
            AIOptimization.resume_id == resume_id
        ).order_by(AIOptimization.created_at.desc()).all()
        
        # Get ATS scores
        ats_scores = db.query(ATSScore).filter(
            ATSScore.resume_id == resume_id
        ).order_by(ATSScore.analyzed_at.desc()).all()
        
        return {
            "success": True,
            "data": {
                "optimizations": [
                    {
                        "id": opt.id,
                        "type": opt.optimization_type,
                        "original_content": opt.original_content,
                        "optimized_content": opt.optimized_content,
                        "score": opt.score,
                        "created_at": opt.created_at
                    }
                    for opt in optimizations
                ],
                "ats_scores": [
                    {
                        "id": score.id,
                        "overall_score": score.overall_score,
                        "keyword_score": score.keyword_score,
                        "format_score": score.format_score,
                        "readability_score": score.readability_score,
                        "suggestions": json.loads(score.suggestions) if score.suggestions else [],
                        "industry": score.industry,
                        "analyzed_at": score.analyzed_at
                    }
                    for score in ats_scores
                ]
            },
            "message": "Optimization history retrieved successfully"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get optimization history: {str(e)}")

@router.get("/industry-keywords/{industry}")
async def get_industry_keywords(
    industry: str,
    current_user: User = Depends(get_current_user)
):
    """Get relevant keywords for a specific industry"""
    try:
        keywords = ai_optimizer.industry_keywords.get(industry.lower(), [])
        
        return {
            "success": True,
            "data": {
                "industry": industry,
                "keywords": keywords
            },
            "message": "Industry keywords retrieved successfully"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get industry keywords: {str(e)}")

@router.get("/supported-industries")
async def get_supported_industries():
    """Get list of supported industries for optimization"""
    return {
        "success": True,
        "data": {
            "industries": list(ai_optimizer.industry_keywords.keys())
        },
        "message": "Supported industries retrieved successfully"
    }
