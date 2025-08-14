import openai
import json
import requests
from typing import Dict, Any, Optional
from app.core.config import settings
from app.db.models import CoverLetter, Resume
from sqlalchemy.orm import Session

# Initialize OpenAI
openai.api_key = settings.OPENAI_API_KEY

class AICoverLetterGenerator:
    def __init__(self):
        self.tone_templates = {
            "formal": {
                "greeting": "Dear Hiring Manager,",
                "opening": "I am writing to express my strong interest in the {job_title} position at {company_name}.",
                "closing": "I look forward to the opportunity to discuss how my experience can contribute to your team.\n\nSincerely,"
            },
            "casual": {
                "greeting": "Hello {company_name} Team,",
                "opening": "I'm excited to apply for the {job_title} role at {company_name}.",
                "closing": "I'd love to chat more about how I can help {company_name} achieve its goals.\n\nBest regards,"
            },
            "creative": {
                "greeting": "Hello there!",
                "opening": "Your {job_title} posting caught my attention, and I couldn't help but get excited about the possibility of joining the innovative team at {company_name}.",
                "closing": "I'm eager to bring my creativity and passion to {company_name}.\n\nCreatively yours,"
            }
        }
        
        self.industry_focus = {
            "technology": "innovation, problem-solving, technical expertise, scalability, user experience",
            "marketing": "brand growth, customer engagement, ROI, creative campaigns, data-driven strategies",
            "finance": "financial accuracy, risk management, compliance, analytical thinking, strategic planning",
            "healthcare": "patient care, attention to detail, compliance, empathy, teamwork",
            "sales": "relationship building, revenue growth, customer satisfaction, negotiation, results-driven",
            "education": "student development, curriculum design, mentoring, communication, adaptability",
            "consulting": "strategic thinking, client relationships, problem-solving, analytical skills, communication"
        }

    async def analyze_job_description(self, job_description: str) -> Dict[str, Any]:
        """Analyze job description to extract key requirements and company culture"""
        prompt = f"""
        Analyze the following job description and extract key information:
        
        Job Description: {job_description}
        
        Please provide a JSON response with the following structure:
        {{
            "key_requirements": ["requirement1", "requirement2", ...],
            "preferred_skills": ["skill1", "skill2", ...],
            "company_culture_indicators": ["culture1", "culture2", ...],
            "industry": "detected industry",
            "experience_level": "entry/mid/senior",
            "key_responsibilities": ["responsibility1", "responsibility2", ...],
            "company_values": ["value1", "value2", ...]
        }}
        """
        
        try:
            response = await openai.ChatCompletion.acreate(
                model=settings.AI_MODEL,
                messages=[{"role": "user", "content": prompt}],
                max_tokens=1000,
                temperature=0.3
            )
            
            content = response.choices[0].message.content.strip()
            # Try to parse JSON, fallback to basic analysis if parsing fails
            try:
                return json.loads(content)
            except json.JSONDecodeError:
                return self._fallback_job_analysis(job_description)
                
        except Exception as e:
            print(f"Error analyzing job description: {e}")
            return self._fallback_job_analysis(job_description)

    def _fallback_job_analysis(self, job_description: str) -> Dict[str, Any]:
        """Fallback job analysis using basic text processing"""
        text = job_description.lower()
        
        # Basic industry detection
        industry = "general"
        if any(word in text for word in ["software", "developer", "programming", "tech"]):
            industry = "technology"
        elif any(word in text for word in ["marketing", "brand", "campaign", "seo"]):
            industry = "marketing"
        elif any(word in text for word in ["finance", "accounting", "budget", "financial"]):
            industry = "finance"
        
        # Basic experience level detection
        experience_level = "mid"
        if any(word in text for word in ["entry", "junior", "graduate", "0-2 years"]):
            experience_level = "entry"
        elif any(word in text for word in ["senior", "lead", "manager", "5+ years"]):
            experience_level = "senior"
        
        return {
            "key_requirements": [],
            "preferred_skills": [],
            "company_culture_indicators": [],
            "industry": industry,
            "experience_level": experience_level,
            "key_responsibilities": [],
            "company_values": []
        }

    async def research_company(self, company_name: str) -> Dict[str, Any]:
        """Research company information (simplified version for demo)"""
        # In production, this would integrate with APIs like Clearbit, LinkedIn, or company databases
        return {
            "mission": f"Leading company in their industry committed to innovation and excellence",
            "values": ["Innovation", "Excellence", "Teamwork", "Customer Focus"],
            "recent_news": [],
            "size": "Medium",
            "industry_focus": "Technology"
        }

    async def generate_cover_letter(
        self, 
        resume_data: Dict[str, Any], 
        job_title: str, 
        company_name: str, 
        job_description: str, 
        tone: str = "formal",
        industry: str = None
    ) -> str:
        """Generate a personalized cover letter"""
        
        # Analyze job description
        job_analysis = await self.analyze_job_description(job_description)
        
        # Research company (simplified)
        company_info = await self.research_company(company_name)
        
        # Extract relevant experience from resume
        relevant_experience = self._extract_relevant_experience(resume_data, job_analysis)
        
        # Get tone template
        tone_template = self.tone_templates.get(tone, self.tone_templates["formal"])
        
        # Generate cover letter content
        prompt = f"""
        Generate a compelling cover letter based on the following information:
        
        Job Information:
        - Position: {job_title}
        - Company: {company_name}
        - Job Requirements: {', '.join(job_analysis.get('key_requirements', []))}
        - Industry: {job_analysis.get('industry', industry or 'general')}
        
        Candidate Information:
        - Relevant Experience: {relevant_experience}
        - Skills: {', '.join(resume_data.get('skills', []))}
        - Education: {resume_data.get('education', '')}
        
        Tone: {tone}
        
        Structure the cover letter as follows:
        1. {tone_template['greeting']}
        2. Opening paragraph: {tone_template['opening']}
        3. 2-3 body paragraphs highlighting relevant experience and skills
        4. Closing paragraph: {tone_template['closing']}
        5. [Your Name]
        
        Guidelines:
        - Keep it to 3-4 paragraphs maximum
        - Be specific about achievements and experience
        - Show knowledge of the company and role
        - Match the requested tone ({tone})
        - Include relevant keywords from job description
        - Make it personal and authentic
        
        Generate the complete cover letter:
        """
        
        try:
            response = await openai.ChatCompletion.acreate(
                model=settings.AI_MODEL,
                messages=[{"role": "user", "content": prompt}],
                max_tokens=1500,
                temperature=0.7
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            print(f"Error generating cover letter: {e}")
            return self._generate_fallback_cover_letter(job_title, company_name, tone_template)

    def _extract_relevant_experience(self, resume_data: Dict[str, Any], job_analysis: Dict[str, Any]) -> str:
        """Extract most relevant experience from resume data"""
        experience = resume_data.get('experience', [])
        if not experience:
            return "Professional experience in relevant field"
        
        # Simple relevance scoring based on keywords
        job_keywords = job_analysis.get('key_requirements', []) + job_analysis.get('preferred_skills', [])
        
        relevant_exp = []
        for exp in experience[:3]:  # Take top 3 experiences
            exp_text = f"{exp.get('title', '')} at {exp.get('company', '')} - {exp.get('description', '')}"
            relevant_exp.append(exp_text)
        
        return "; ".join(relevant_exp)

    def _generate_fallback_cover_letter(self, job_title: str, company_name: str, tone_template: Dict[str, str]) -> str:
        """Generate a basic cover letter if AI generation fails"""
        return f"""
{tone_template['greeting'].format(company_name=company_name)}

{tone_template['opening'].format(job_title=job_title, company_name=company_name)}

I believe my professional experience and skills make me an excellent candidate for this role. Throughout my career, I have developed strong problem-solving abilities and a commitment to delivering high-quality results.

My background has prepared me well for the challenges of this position, and I am particularly excited about the opportunity to contribute to {company_name}'s continued success.

{tone_template['closing'].format(company_name=company_name)}

[Your Name]
        """.strip()

    async def save_cover_letter(
        self, 
        db: Session, 
        user_id: int, 
        resume_id: Optional[int], 
        job_title: str, 
        company_name: str, 
        job_description: str, 
        tone: str, 
        industry: str, 
        content: str
    ) -> CoverLetter:
        """Save cover letter to database"""
        cover_letter = CoverLetter(
            user_id=user_id,
            resume_id=resume_id,
            job_title=job_title,
            company_name=company_name,
            job_description=job_description,
            tone=tone,
            industry=industry,
            content=content
        )
        db.add(cover_letter)
        db.commit()
        db.refresh(cover_letter)
        return cover_letter

    async def get_industry_template(self, industry: str, tone: str = "formal") -> Dict[str, str]:
        """Get industry-specific cover letter template"""
        base_template = self.tone_templates.get(tone, self.tone_templates["formal"])
        industry_focus = self.industry_focus.get(industry.lower(), "professional excellence and dedication")
        
        return {
            **base_template,
            "industry_focus": industry_focus,
            "industry_keywords": self._get_industry_keywords(industry)
        }

    def _get_industry_keywords(self, industry: str) -> str:
        """Get relevant keywords for industry"""
        keywords_map = {
            "technology": "innovation, scalability, user experience, agile, technical expertise",
            "marketing": "brand awareness, customer engagement, ROI, digital marketing, analytics",
            "finance": "financial analysis, risk management, compliance, strategic planning",
            "healthcare": "patient care, clinical excellence, regulatory compliance, teamwork",
            "sales": "revenue growth, client relationships, quota achievement, business development"
        }
        return keywords_map.get(industry.lower(), "professional excellence, teamwork, results-driven")

# Global instance
cover_letter_generator = AICoverLetterGenerator()
