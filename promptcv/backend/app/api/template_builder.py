from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
import json

from app.deps import get_db, get_current_user
from app.db.models import User, CustomTemplate
from app.core.template_builder import template_builder
from app.core.config import settings

router = APIRouter(prefix="/template-builder", tags=["Advanced Template Builder"])

# Pydantic models
class TemplateCreateRequest(BaseModel):
    name: str
    layout_type: str = "classic"
    sections: Optional[List[str]] = None
    industry: Optional[str] = None
    is_public: bool = False

class TemplateCustomizationRequest(BaseModel):
    template_id: str
    colors: Optional[List[str]] = None
    primary_font: Optional[str] = None
    secondary_font: Optional[str] = None
    sections: Optional[List[str]] = None

class IndustryTemplateRequest(BaseModel):
    industry: str
    customizations: Optional[Dict[str, Any]] = None

class TemplateResponse(BaseModel):
    success: bool
    data: Any
    message: str

@router.post("/create", response_model=TemplateResponse)
async def create_custom_template(
    request: TemplateCreateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new custom template"""
    try:
        # Create template structure
        template_data = template_builder.create_template_structure(
            request.layout_type,
            request.sections
        )
        
        # Apply industry-specific settings if specified
        if request.industry:
            industry_template = template_builder.create_industry_template(request.industry)
            template_data.update(industry_template)
        
        # Validate template
        validation = template_builder.validate_template(template_data)
        if not validation["valid"]:
            raise HTTPException(status_code=400, detail=f"Invalid template: {validation['errors']}")
        
        # Save to database
        saved_template = await template_builder.save_custom_template(
            db=db,
            user_id=current_user.id,
            name=request.name,
            template_data=template_data,
            industry=request.industry,
            is_public=request.is_public
        )
        
        return TemplateResponse(
            success=True,
            data={
                "id": saved_template.id,
                "name": saved_template.name,
                "template_data": json.loads(saved_template.template_data),
                "css_styles": saved_template.css_styles,
                "industry": saved_template.industry,
                "created_at": saved_template.created_at
            },
            message="Custom template created successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create template: {str(e)}")

@router.put("/customize/{template_id}", response_model=TemplateResponse)
async def customize_template(
    template_id: int,
    request: TemplateCustomizationRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Customize an existing template"""
    try:
        # Get template
        template = db.query(CustomTemplate).filter(
            CustomTemplate.id == template_id,
            CustomTemplate.user_id == current_user.id
        ).first()
        
        if not template:
            raise HTTPException(status_code=404, detail="Template not found")
        
        # Load current template data
        template_data = json.loads(template.template_data)
        
        # Apply customizations
        if request.colors:
            template_data = template_builder.customize_colors(template_data, request.colors)
        
        if request.primary_font:
            template_data = template_builder.customize_fonts(
                template_data, 
                request.primary_font, 
                request.secondary_font
            )
        
        if request.sections:
            template_data["sections"] = template_builder._create_sections(request.sections)
        
        # Validate updated template
        validation = template_builder.validate_template(template_data)
        if not validation["valid"]:
            raise HTTPException(status_code=400, detail=f"Invalid template: {validation['errors']}")
        
        # Generate new CSS
        new_css = template_builder.generate_css(template_data)
        
        # Update template
        template.template_data = json.dumps(template_data)
        template.css_styles = new_css
        template.color_scheme = json.dumps(template_data["styling"]["colors"])
        template.font_family = template_data["styling"]["fonts"]["primary"]
        
        db.commit()
        db.refresh(template)
        
        return TemplateResponse(
            success=True,
            data={
                "id": template.id,
                "template_data": json.loads(template.template_data),
                "css_styles": template.css_styles,
                "updated_at": template.updated_at
            },
            message="Template customized successfully"
        )
    
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to customize template: {str(e)}")

@router.post("/industry-template", response_model=TemplateResponse)
async def create_industry_template(
    request: IndustryTemplateRequest,
    current_user: User = Depends(get_current_user)
):
    """Create a template optimized for a specific industry"""
    try:
        template_data = template_builder.create_industry_template(
            request.industry,
            request.customizations
        )
        
        return TemplateResponse(
            success=True,
            data={
                "template_data": template_data,
                "css_styles": template_builder.generate_css(template_data)
            },
            message=f"Industry template for {request.industry} created successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create industry template: {str(e)}")

@router.get("/", response_model=TemplateResponse)
async def get_user_templates(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all templates for the current user"""
    try:
        templates = db.query(CustomTemplate).filter(
            CustomTemplate.user_id == current_user.id
        ).order_by(CustomTemplate.created_at.desc()).all()
        
        return TemplateResponse(
            success=True,
            data={
                "templates": [
                    {
                        "id": t.id,
                        "name": t.name,
                        "industry": t.industry,
                        "layout_type": t.layout_type,
                        "color_scheme": json.loads(t.color_scheme) if t.color_scheme else None,
                        "font_family": t.font_family,
                        "is_public": t.is_public,
                        "created_at": t.created_at,
                        "updated_at": t.updated_at
                    }
                    for t in templates
                ]
            },
            message="User templates retrieved successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get templates: {str(e)}")

@router.get("/public", response_model=TemplateResponse)
async def get_public_templates(
    industry: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get public templates, optionally filtered by industry"""
    try:
        query = db.query(CustomTemplate).filter(CustomTemplate.is_public == True)
        
        if industry:
            query = query.filter(CustomTemplate.industry == industry)
        
        templates = query.order_by(CustomTemplate.created_at.desc()).all()
        
        return TemplateResponse(
            success=True,
            data={
                "templates": [
                    {
                        "id": t.id,
                        "name": t.name,
                        "industry": t.industry,
                        "layout_type": t.layout_type,
                        "color_scheme": json.loads(t.color_scheme) if t.color_scheme else None,
                        "font_family": t.font_family,
                        "created_at": t.created_at
                    }
                    for t in templates
                ]
            },
            message="Public templates retrieved successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get public templates: {str(e)}")

@router.get("/{template_id}", response_model=TemplateResponse)
async def get_template(
    template_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific template"""
    try:
        template = db.query(CustomTemplate).filter(
            CustomTemplate.id == template_id
        ).filter(
            (CustomTemplate.user_id == current_user.id) | 
            (CustomTemplate.is_public == True)
        ).first()
        
        if not template:
            raise HTTPException(status_code=404, detail="Template not found")
        
        return TemplateResponse(
            success=True,
            data={
                "id": template.id,
                "name": template.name,
                "template_data": json.loads(template.template_data),
                "css_styles": template.css_styles,
                "industry": template.industry,
                "layout_type": template.layout_type,
                "color_scheme": json.loads(template.color_scheme) if template.color_scheme else None,
                "font_family": template.font_family,
                "is_public": template.is_public,
                "created_at": template.created_at,
                "updated_at": template.updated_at
            },
            message="Template retrieved successfully"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get template: {str(e)}")

@router.delete("/{template_id}")
async def delete_template(
    template_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a custom template"""
    try:
        template = db.query(CustomTemplate).filter(
            CustomTemplate.id == template_id,
            CustomTemplate.user_id == current_user.id
        ).first()
        
        if not template:
            raise HTTPException(status_code=404, detail="Template not found")
        
        db.delete(template)
        db.commit()
        
        return {
            "success": True,
            "message": "Template deleted successfully"
        }
    
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to delete template: {str(e)}")

@router.get("/layouts/available")
async def get_available_layouts():
    """Get all available layout types"""
    return {
        "success": True,
        "data": {
            "layouts": template_builder.get_available_layouts()
        },
        "message": "Available layouts retrieved successfully"
    }

@router.get("/industries/available")
async def get_available_industries():
    """Get all available industry templates"""
    return {
        "success": True,
        "data": {
            "industries": template_builder.get_industry_templates()
        },
        "message": "Available industry templates retrieved successfully"
    }

@router.get("/fonts/available")
async def get_available_fonts():
    """Get list of available fonts"""
    return {
        "success": True,
        "data": {
            "fonts": settings.ALLOWED_FONTS
        },
        "message": "Available fonts retrieved successfully"
    }

@router.get("/colors/default")
async def get_default_colors():
    """Get default color schemes"""
    return {
        "success": True,
        "data": {
            "colors": settings.DEFAULT_COLORS,
            "schemes": {
                "professional": ["#333333", "#666666", "#0066CC"],
                "creative": ["#FF6B00", "#333333", "#888888"],
                "modern": ["#28A745", "#333333", "#666666"],
                "elegant": ["#DC3545", "#333333", "#777777"],
                "minimal": ["#000000", "#666666", "#CCCCCC"]
            }
        },
        "message": "Default colors retrieved successfully"
    }

@router.post("/validate")
async def validate_template(
    template_data: Dict[str, Any]
):
    """Validate a template structure"""
    try:
        validation = template_builder.validate_template(template_data)
        
        return {
            "success": True,
            "data": validation,
            "message": "Template validation completed"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to validate template: {str(e)}")

@router.post("/preview")
async def preview_template(
    template_data: Dict[str, Any],
    sample_data: Optional[Dict[str, Any]] = None
):
    """Preview a template with sample data"""
    try:
        # Generate CSS for preview
        css_styles = template_builder.generate_css(template_data)
        
        # Use sample data if not provided
        if not sample_data:
            sample_data = {
                "name": "John Doe",
                "title": "Software Engineer",
                "email": "john.doe@example.com",
                "phone": "(555) 123-4567",
                "summary": "Experienced software engineer with 5+ years of experience in full-stack development.",
                "experience": [
                    {
                        "title": "Senior Developer",
                        "company": "Tech Corp",
                        "dates": "2020 - Present",
                        "description": "Led development of web applications using React and Node.js"
                    }
                ],
                "education": [
                    {
                        "degree": "Bachelor of Computer Science",
                        "institution": "State University",
                        "dates": "2015 - 2019"
                    }
                ],
                "skills": ["JavaScript", "React", "Node.js", "Python", "SQL"]
            }
        
        return {
            "success": True,
            "data": {
                "template_data": template_data,
                "css_styles": css_styles,
                "sample_data": sample_data
            },
            "message": "Template preview generated successfully"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate preview: {str(e)}")
