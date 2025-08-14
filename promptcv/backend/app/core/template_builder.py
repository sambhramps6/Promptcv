import json
import uuid
from typing import Dict, Any, List, Optional
from app.core.config import settings
from app.db.models import CustomTemplate
from sqlalchemy.orm import Session

class AdvancedTemplateBuilder:
    def __init__(self):
        self.default_layouts = {
            "classic": {
                "structure": ["header", "summary", "experience", "education", "skills"],
                "columns": 1,
                "spacing": "normal",
                "alignment": "left"
            },
            "modern": {
                "structure": ["header", "skills", "experience", "education", "projects"],
                "columns": 2,
                "spacing": "compact",
                "alignment": "left"
            },
            "creative": {
                "structure": ["header", "portfolio", "experience", "skills", "education"],
                "columns": 1,
                "spacing": "wide",
                "alignment": "center"
            },
            "executive": {
                "structure": ["header", "executive_summary", "achievements", "experience", "education"],
                "columns": 1,
                "spacing": "normal",
                "alignment": "left"
            },
            "technical": {
                "structure": ["header", "technical_skills", "projects", "experience", "education"],
                "columns": 2,
                "spacing": "compact",
                "alignment": "left"
            }
        }
        
        self.industry_templates = {
            "technology": {
                "color_scheme": ["#0066CC", "#333333", "#666666"],
                "font": "Arial",
                "layout": "technical",
                "sections": ["header", "technical_skills", "projects", "experience", "education", "certifications"]
            },
            "creative": {
                "color_scheme": ["#FF6B00", "#333333", "#888888"],
                "font": "Open Sans",
                "layout": "creative",
                "sections": ["header", "portfolio", "experience", "skills", "education", "awards"]
            },
            "finance": {
                "color_scheme": ["#28A745", "#333333", "#666666"],
                "font": "Times New Roman",
                "layout": "executive",
                "sections": ["header", "executive_summary", "experience", "education", "certifications"]
            },
            "healthcare": {
                "color_scheme": ["#0066CC", "#333333", "#666666"],
                "font": "Calibri",
                "layout": "classic",
                "sections": ["header", "professional_summary", "experience", "education", "licenses", "skills"]
            },
            "marketing": {
                "color_scheme": ["#DC3545", "#333333", "#777777"],
                "font": "Roboto",
                "layout": "modern",
                "sections": ["header", "brand_statement", "achievements", "experience", "education", "skills"]
            }
        }

    def create_template_structure(self, layout_type: str, sections: List[str] = None) -> Dict[str, Any]:
        """Create basic template structure"""
        layout = self.default_layouts.get(layout_type, self.default_layouts["classic"])
        
        if sections:
            layout["structure"] = sections
        
        template_structure = {
            "id": str(uuid.uuid4()),
            "layout": layout,
            "sections": self._create_sections(layout["structure"]),
            "styling": {
                "colors": {
                    "primary": "#333333",
                    "secondary": "#666666",
                    "accent": "#0066CC"
                },
                "fonts": {
                    "primary": "Arial",
                    "secondary": "Arial"
                },
                "spacing": {
                    "section_margin": "20px",
                    "item_margin": "10px",
                    "line_height": "1.4"
                }
            },
            "responsive": {
                "mobile": True,
                "tablet": True,
                "print": True
            }
        }
        
        return template_structure

    def _create_sections(self, section_names: List[str]) -> Dict[str, Any]:
        """Create section configurations"""
        sections = {}
        
        section_configs = {
            "header": {
                "type": "header",
                "fields": ["name", "title", "contact"],
                "styling": {
                    "text_align": "center",
                    "background": "none",
                    "border_bottom": "2px solid"
                }
            },
            "summary": {
                "type": "text",
                "fields": ["professional_summary"],
                "styling": {
                    "text_align": "left",
                    "font_style": "normal"
                }
            },
            "experience": {
                "type": "list",
                "fields": ["company", "title", "dates", "description"],
                "styling": {
                    "list_style": "none",
                    "item_spacing": "15px"
                }
            },
            "education": {
                "type": "list",
                "fields": ["institution", "degree", "dates", "details"],
                "styling": {
                    "list_style": "none",
                    "item_spacing": "10px"
                }
            },
            "skills": {
                "type": "grid",
                "fields": ["skill_categories"],
                "styling": {
                    "columns": 2,
                    "gap": "10px"
                }
            },
            "projects": {
                "type": "list",
                "fields": ["project_name", "description", "technologies", "links"],
                "styling": {
                    "list_style": "none",
                    "item_spacing": "15px"
                }
            },
            "technical_skills": {
                "type": "grid",
                "fields": ["programming_languages", "frameworks", "tools", "databases"],
                "styling": {
                    "columns": 2,
                    "gap": "15px"
                }
            },
            "portfolio": {
                "type": "gallery",
                "fields": ["portfolio_items"],
                "styling": {
                    "columns": 3,
                    "gap": "20px"
                }
            },
            "achievements": {
                "type": "list",
                "fields": ["achievement_title", "description", "date"],
                "styling": {
                    "list_style": "bullet",
                    "item_spacing": "8px"
                }
            },
            "certifications": {
                "type": "list",
                "fields": ["certification_name", "issuer", "date", "credential_id"],
                "styling": {
                    "list_style": "none",
                    "item_spacing": "10px"
                }
            },
            "executive_summary": {
                "type": "text",
                "fields": ["executive_summary"],
                "styling": {
                    "text_align": "justify",
                    "font_weight": "normal"
                }
            }
        }
        
        for section_name in section_names:
            if section_name in section_configs:
                sections[section_name] = section_configs[section_name]
        
        return sections

    def customize_colors(self, template: Dict[str, Any], color_scheme: List[str]) -> Dict[str, Any]:
        """Apply custom color scheme to template"""
        if len(color_scheme) >= 3:
            template["styling"]["colors"]["primary"] = color_scheme[0]
            template["styling"]["colors"]["secondary"] = color_scheme[1]
            template["styling"]["colors"]["accent"] = color_scheme[2]
        
        return template

    def customize_fonts(self, template: Dict[str, Any], primary_font: str, secondary_font: str = None) -> Dict[str, Any]:
        """Apply custom fonts to template"""
        if primary_font in settings.ALLOWED_FONTS:
            template["styling"]["fonts"]["primary"] = primary_font
        
        if secondary_font and secondary_font in settings.ALLOWED_FONTS:
            template["styling"]["fonts"]["secondary"] = secondary_font
        else:
            template["styling"]["fonts"]["secondary"] = primary_font
        
        return template

    def generate_css(self, template: Dict[str, Any]) -> str:
        """Generate CSS from template configuration"""
        colors = template["styling"]["colors"]
        fonts = template["styling"]["fonts"]
        spacing = template["styling"]["spacing"]
        
        css = f"""
        .resume-template {{
            font-family: '{fonts["primary"]}', sans-serif;
            color: {colors["primary"]};
            line-height: {spacing["line_height"]};
            max-width: 8.5in;
            margin: 0 auto;
            padding: 0.5in;
        }}
        
        .resume-header {{
            text-align: center;
            margin-bottom: {spacing["section_margin"]};
            border-bottom: 2px solid {colors["accent"]};
            padding-bottom: 15px;
        }}
        
        .resume-name {{
            font-size: 28px;
            font-weight: bold;
            color: {colors["primary"]};
            margin-bottom: 5px;
        }}
        
        .resume-title {{
            font-size: 16px;
            color: {colors["secondary"]};
            margin-bottom: 10px;
        }}
        
        .resume-contact {{
            font-size: 14px;
            color: {colors["secondary"]};
        }}
        
        .resume-section {{
            margin-bottom: {spacing["section_margin"]};
        }}
        
        .section-title {{
            font-size: 18px;
            font-weight: bold;
            color: {colors["accent"]};
            margin-bottom: {spacing["item_margin"]};
            padding-bottom: 5px;
            border-bottom: 1px solid {colors["secondary"]};
        }}
        
        .experience-item, .education-item, .project-item {{
            margin-bottom: {spacing["item_margin"]};
        }}
        
        .item-title {{
            font-weight: bold;
            color: {colors["primary"]};
        }}
        
        .item-company, .item-institution {{
            color: {colors["accent"]};
            font-weight: 600;
        }}
        
        .item-dates {{
            color: {colors["secondary"]};
            font-style: italic;
            float: right;
        }}
        
        .item-description {{
            color: {colors["primary"]};
            margin-top: 5px;
        }}
        
        .skills-grid {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
        }}
        
        .skill-category {{
            background: #f8f9fa;
            padding: 10px;
            border-left: 3px solid {colors["accent"]};
        }}
        
        .skill-category-title {{
            font-weight: bold;
            color: {colors["accent"]};
            margin-bottom: 5px;
        }}
        
        .technical-skills {{
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
        }}
        
        .portfolio-gallery {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
        }}
        
        .portfolio-item {{
            border: 1px solid #e0e0e0;
            padding: 15px;
            border-radius: 5px;
        }}
        
        @media print {{
            .resume-template {{
                padding: 0.25in;
                font-size: 12px;
            }}
            
            .resume-name {{
                font-size: 22px;
            }}
            
            .section-title {{
                font-size: 14px;
            }}
        }}
        
        @media (max-width: 768px) {{
            .technical-skills, .skills-grid {{
                grid-template-columns: 1fr;
            }}
            
            .portfolio-gallery {{
                grid-template-columns: 1fr;
            }}
            
            .item-dates {{
                float: none;
                display: block;
            }}
        }}
        """
        
        return css

    def create_industry_template(self, industry: str, customizations: Dict[str, Any] = None) -> Dict[str, Any]:
        """Create template optimized for specific industry"""
        industry_config = self.industry_templates.get(industry.lower())
        
        if not industry_config:
            industry_config = self.industry_templates["technology"]  # Default fallback
        
        template = self.create_template_structure(
            industry_config["layout"],
            industry_config["sections"]
        )
        
        # Apply industry-specific styling
        template = self.customize_colors(template, industry_config["color_scheme"])
        template = self.customize_fonts(template, industry_config["font"])
        
        # Apply custom modifications if provided
        if customizations:
            if "colors" in customizations:
                template = self.customize_colors(template, customizations["colors"])
            if "font" in customizations:
                template = self.customize_fonts(template, customizations["font"])
            if "sections" in customizations:
                template["sections"] = self._create_sections(customizations["sections"])
        
        return template

    async def save_custom_template(
        self, 
        db: Session, 
        user_id: int, 
        name: str, 
        template_data: Dict[str, Any], 
        industry: str = None,
        is_public: bool = False
    ) -> CustomTemplate:
        """Save custom template to database"""
        css_styles = self.generate_css(template_data)
        
        custom_template = CustomTemplate(
            user_id=user_id,
            name=name,
            template_data=json.dumps(template_data),
            css_styles=css_styles,
            color_scheme=json.dumps(template_data["styling"]["colors"]),
            font_family=template_data["styling"]["fonts"]["primary"],
            layout_type=template_data["layout"]["structure"][0] if template_data["layout"]["structure"] else "classic",
            industry=industry,
            is_public=is_public
        )
        
        db.add(custom_template)
        db.commit()
        db.refresh(custom_template)
        return custom_template

    def get_available_layouts(self) -> Dict[str, Any]:
        """Get all available layout types"""
        return self.default_layouts

    def get_industry_templates(self) -> Dict[str, Any]:
        """Get all industry-specific templates"""
        return self.industry_templates

    def validate_template(self, template_data: Dict[str, Any]) -> Dict[str, Any]:
        """Validate template structure and return validation result"""
        errors = []
        warnings = []
        
        # Check required fields
        if "layout" not in template_data:
            errors.append("Template must have a layout configuration")
        
        if "sections" not in template_data:
            errors.append("Template must have sections defined")
        
        if "styling" not in template_data:
            warnings.append("Template should have styling configuration")
        
        # Validate color scheme
        if "styling" in template_data and "colors" in template_data["styling"]:
            colors = template_data["styling"]["colors"]
            required_colors = ["primary", "secondary", "accent"]
            for color in required_colors:
                if color not in colors:
                    warnings.append(f"Missing {color} color in color scheme")
        
        # Validate fonts
        if "styling" in template_data and "fonts" in template_data["styling"]:
            fonts = template_data["styling"]["fonts"]
            if "primary" in fonts and fonts["primary"] not in settings.ALLOWED_FONTS:
                warnings.append(f"Font '{fonts['primary']}' is not in allowed fonts list")
        
        return {
            "valid": len(errors) == 0,
            "errors": errors,
            "warnings": warnings
        }

# Global instance
template_builder = AdvancedTemplateBuilder()
