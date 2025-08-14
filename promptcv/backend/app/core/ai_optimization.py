import openai
import json
import re
from typing import List, Dict, Any, Optional
from app.core.config import settings
from app.db.models import Resume, AIOptimization, ATSScore
from sqlalchemy.orm import Session

# Initialize OpenAI
openai.api_key = settings.OPENAI_API_KEY

class AIResumeOptimizer:
    def __init__(self):
        self.industry_keywords = self._load_industry_keywords()
        
    def _load_industry_keywords(self) -> Dict[str, List[str]]:
        """Load industry-specific keywords for ATS optimization"""
        # In production, this would load from a database or external API
        return {
            "technology": [
                "python", "javascript", "react", "node.js", "aws", "docker", 
                "kubernetes", "microservices", "api", "database", "sql", "nosql",
                "agile", "scrum", "devops", "ci/cd", "git", "testing", "debugging"
            ],
            "marketing": [
                "seo", "sem", "social media", "content marketing", "analytics",
                "conversion rate", "roi", "brand management", "campaign",
                "digital marketing", "email marketing", "crm", "lead generation"
            ],
            "finance": [
                "financial analysis", "budgeting", "forecasting", "risk management",
                "compliance", "audit", "excel", "powerpoint", "reporting",
                "accounts payable", "accounts receivable", "financial modeling"
            ],
            "healthcare": [
                "patient care", "medical records", "hipaa", "clinical", "treatment",
                "diagnosis", "healthcare", "medical", "nursing", "pharmaceutical"
            ],
            "sales": [
                "lead generation", "customer acquisition", "sales funnel", "crm",
                "quota", "territory management", "prospecting", "closing",
                "relationship building", "negotiation", "revenue growth"
            ]
        }

    async def generate_smart_bullet_points(self, experience: str, job_title: str, industry: str = None) -> List[str]:
        """Generate enhanced bullet points using AI"""
        prompt = f"""
        Enhance the following work experience into 3-5 impactful bullet points for a {job_title} position.
        Focus on achievements, quantifiable results, and action verbs.
        
        Original experience: {experience}
        
        Guidelines:
        - Start with strong action verbs
        - Include specific metrics when possible
        - Highlight achievements and impact
        - Use industry-relevant keywords
        - Keep each bullet point under 150 characters
        
        Return only the bullet points, one per line, starting with •
        """
        
        try:
            response = await openai.ChatCompletion.acreate(
                model=settings.AI_MODEL,
                messages=[{"role": "user", "content": prompt}],
                max_tokens=settings.MAX_TOKENS,
                temperature=settings.TEMPERATURE
            )
            
            content = response.choices[0].message.content.strip()
            bullet_points = [line.strip() for line in content.split('\n') if line.strip().startswith('•')]
            return bullet_points
            
        except Exception as e:
            print(f"Error generating bullet points: {e}")
            return [f"• {experience}"]

    async def optimize_keywords(self, content: str, industry: str, target_keywords: List[str] = None) -> str:
        """Optimize content with industry-specific keywords"""
        keywords = target_keywords or self.industry_keywords.get(industry.lower(), [])
        
        prompt = f"""
        Optimize the following resume content by naturally incorporating relevant keywords while maintaining readability and authenticity.
        
        Content: {content}
        Industry: {industry}
        Target Keywords: {', '.join(keywords[:10])}
        
        Guidelines:
        - Naturally integrate keywords without keyword stuffing
        - Maintain the original meaning and achievements
        - Ensure the content flows naturally
        - Prioritize the most relevant keywords
        
        Return the optimized content:
        """
        
        try:
            response = await openai.ChatCompletion.acreate(
                model=settings.AI_MODEL,
                messages=[{"role": "user", "content": prompt}],
                max_tokens=settings.MAX_TOKENS,
                temperature=0.5
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            print(f"Error optimizing keywords: {e}")
            return content

    def calculate_ats_score(self, resume_data: Dict[str, Any], industry: str) -> Dict[str, Any]:
        """Calculate ATS compatibility score"""
        score_breakdown = {
            "keyword_score": 0,
            "format_score": 0,
            "readability_score": 0,
            "overall_score": 0,
            "suggestions": []
        }
        
        # Keyword Analysis
        content = json.dumps(resume_data).lower()
        industry_keywords = self.industry_keywords.get(industry.lower(), [])
        
        if industry_keywords:
            found_keywords = sum(1 for keyword in industry_keywords if keyword in content)
            score_breakdown["keyword_score"] = min(100, (found_keywords / len(industry_keywords)) * 100)
        else:
            score_breakdown["keyword_score"] = 75  # Default score if industry not found
        
        # Format Analysis
        format_score = 100
        suggestions = []
        
        # Check for common ATS-friendly practices
        if not resume_data.get("contact"):
            format_score -= 20
            suggestions.append("Add complete contact information")
        
        if not resume_data.get("experience"):
            format_score -= 30
            suggestions.append("Include work experience section")
        
        if not resume_data.get("skills"):
            format_score -= 15
            suggestions.append("Add a skills section")
        
        # Check for problematic elements
        resume_text = json.dumps(resume_data)
        if any(char in resume_text for char in ['@', '#', '&']):
            format_score -= 10
            suggestions.append("Avoid special characters that may confuse ATS")
        
        score_breakdown["format_score"] = max(0, format_score)
        
        # Readability Score
        readability_score = 85  # Base score
        
        # Check for bullet points
        if "•" in resume_text or "●" in resume_text:
            readability_score += 10
        else:
            suggestions.append("Use bullet points for better readability")
        
        # Check for action verbs
        action_verbs = ["managed", "led", "developed", "created", "implemented", "achieved", "improved"]
        if any(verb in content for verb in action_verbs):
            readability_score += 5
        else:
            suggestions.append("Start bullet points with strong action verbs")
        
        score_breakdown["readability_score"] = min(100, readability_score)
        score_breakdown["suggestions"] = suggestions
        
        # Overall Score
        score_breakdown["overall_score"] = int(
            (score_breakdown["keyword_score"] * 0.4 + 
             score_breakdown["format_score"] * 0.4 + 
             score_breakdown["readability_score"] * 0.2)
        )
        
        return score_breakdown

    async def improve_grammar_and_style(self, content: str) -> str:
        """Improve grammar and professional style"""
        prompt = f"""
        Improve the grammar, style, and professional tone of the following resume content.
        Maintain all factual information and achievements.
        
        Content: {content}
        
        Guidelines:
        - Fix any grammatical errors
        - Improve sentence structure and flow
        - Use professional language
        - Maintain all specific details and achievements
        - Keep the same length approximately
        
        Return the improved content:
        """
        
        try:
            response = await openai.ChatCompletion.acreate(
                model=settings.AI_MODEL,
                messages=[{"role": "user", "content": prompt}],
                max_tokens=settings.MAX_TOKENS,
                temperature=0.3
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            print(f"Error improving grammar: {e}")
            return content

    async def save_optimization(self, db: Session, resume_id: int, optimization_type: str, 
                              original_content: str, optimized_content: str, score: int = None):
        """Save optimization results to database"""
        optimization = AIOptimization(
            resume_id=resume_id,
            optimization_type=optimization_type,
            original_content=original_content,
            optimized_content=optimized_content,
            score=score
        )
        db.add(optimization)
        db.commit()
        return optimization

# Global instance
ai_optimizer = AIResumeOptimizer()
