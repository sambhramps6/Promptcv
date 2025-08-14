"""
Demo script to showcase the new AI features of PromptCV
Run this to see examples of how the AI features work
"""

import json
import asyncio
from typing import Dict, Any

# Mock AI responses for demo purposes (since we may not have OpenAI API key)
class MockAIService:
    def __init__(self):
        self.demo_responses = {
            "bullet_points": [
                "• Led cross-functional team of 8 developers in delivering 3 major product releases, resulting in 35% increase in user engagement",
                "• Architected and implemented microservices infrastructure using Docker and Kubernetes, reducing deployment time by 60%",
                "• Optimized database queries and caching strategies, improving application performance by 45% and reducing server costs by $50K annually",
                "• Mentored 5 junior developers through code reviews and technical workshops, improving team productivity by 25%"
            ],
            "optimized_content": """
Experienced Full-Stack Software Engineer with 5+ years of expertise in Python, JavaScript, and React development. 
Proven track record of leading high-performance teams, implementing scalable microservices architectures, and 
driving significant improvements in application performance and user engagement. Strong background in agile 
methodologies, DevOps practices, and cloud technologies including AWS and Docker.
            """.strip(),
            "improved_grammar": """
Experienced software engineer with extensive expertise in full-stack development, specializing in Python, 
JavaScript, and React technologies. Demonstrated ability to lead cross-functional teams, architect scalable 
solutions, and deliver high-impact projects that drive business growth and improve user experience.
            """.strip(),
            "cover_letter": """
Dear Hiring Manager,

I am writing to express my strong interest in the Senior Software Engineer position at TechCorp Inc. 
Your commitment to innovation and cutting-edge technology solutions aligns perfectly with my career 
aspirations and technical expertise.

With over 5 years of experience in full-stack development, I have successfully led cross-functional 
teams and delivered scalable solutions using Python, JavaScript, and React. In my current role, 
I architected a microservices infrastructure that reduced deployment time by 60% and improved 
overall system performance by 45%.

I am particularly excited about TechCorp's focus on AI-driven solutions and would love to contribute 
my experience in machine learning integration and cloud architecture to help drive your next phase 
of growth.

I look forward to the opportunity to discuss how my experience can contribute to your team.

Sincerely,
[Your Name]
            """.strip()
        }
    
    async def generate_bullet_points(self, experience: str, job_title: str, industry: str = None):
        return self.demo_responses["bullet_points"]
    
    async def optimize_keywords(self, content: str, industry: str, target_keywords=None):
        return self.demo_responses["optimized_content"]
    
    async def improve_grammar(self, content: str):
        return self.demo_responses["improved_grammar"]
    
    def calculate_ats_score(self, resume_data: Dict[str, Any], industry: str):
        return {
            "overall_score": 87,
            "keyword_score": 92,
            "format_score": 85,
            "readability_score": 84,
            "suggestions": [
                "Add more industry-specific keywords related to cloud computing",
                "Include quantifiable achievements in your experience section",
                "Consider adding a professional summary section"
            ]
        }
    
    async def generate_cover_letter(self, resume_data: Dict[str, Any], job_title: str, 
                                  company_name: str, job_description: str, tone: str = "formal"):
        return self.demo_responses["cover_letter"].replace("TechCorp Inc", company_name).replace("Senior Software Engineer", job_title)

async def demo_ai_optimization():
    """Demo AI Resume Optimization features"""
    print("🧠 AI RESUME OPTIMIZATION DEMO")
    print("=" * 50)
    
    ai_service = MockAIService()
    
    # Demo input
    raw_experience = "Worked on web development projects using Python and JavaScript. Built some websites and fixed bugs."
    job_title = "Senior Software Engineer"
    industry = "technology"
    
    print(f"\n📝 Original Experience:")
    print(f"'{raw_experience}'")
    
    # Generate smart bullet points
    print(f"\n✨ AI-Generated Smart Bullet Points:")
    bullet_points = await ai_service.generate_bullet_points(raw_experience, job_title, industry)
    for point in bullet_points:
        print(point)
    
    # Keyword optimization
    print(f"\n🎯 Keyword-Optimized Professional Summary:")
    optimized_summary = await ai_service.optimize_keywords(
        "Software engineer with experience in web development", 
        industry
    )
    print(optimized_summary)
    
    # ATS Score
    print(f"\n📊 ATS Compatibility Analysis:")
    sample_resume = {
        "contact": {"name": "John Doe", "email": "john@example.com"},
        "experience": [{"title": "Software Engineer", "description": raw_experience}],
        "skills": ["Python", "JavaScript", "React", "Docker"]
    }
    
    ats_score = ai_service.calculate_ats_score(sample_resume, industry)
    print(f"Overall Score: {ats_score['overall_score']}%")
    print(f"Keyword Score: {ats_score['keyword_score']}%")
    print(f"Format Score: {ats_score['format_score']}%")
    print(f"Readability Score: {ats_score['readability_score']}%")
    
    print(f"\n💡 Improvement Suggestions:")
    for suggestion in ats_score['suggestions']:
        print(f"• {suggestion}")

async def demo_cover_letter_generator():
    """Demo AI Cover Letter Generator"""
    print("\n\n📝 AI COVER LETTER GENERATOR DEMO")
    print("=" * 50)
    
    ai_service = MockAIService()
    
    # Demo input
    job_title = "Senior Full-Stack Developer"
    company_name = "InnovateTech Solutions"
    job_description = """
    We are looking for a Senior Full-Stack Developer to join our growing team. 
    You will be responsible for developing scalable web applications using modern 
    technologies including React, Node.js, and cloud platforms. Experience with 
    microservices architecture and agile development is preferred.
    """
    
    resume_data = {
        "experience": [
            {
                "title": "Software Engineer",
                "company": "TechCorp",
                "description": "Developed web applications using React and Node.js"
            }
        ],
        "skills": ["React", "Node.js", "Python", "AWS", "Docker"]
    }
    
    print(f"\n🎯 Job: {job_title} at {company_name}")
    print(f"\n📄 Generated Cover Letter:")
    
    cover_letter = await ai_service.generate_cover_letter(
        resume_data, job_title, company_name, job_description, "formal"
    )
    
    print(cover_letter)

def demo_template_builder():
    """Demo Advanced Template Builder"""
    print("\n\n🎨 ADVANCED TEMPLATE BUILDER DEMO")
    print("=" * 50)
    
    # Sample template structure
    template_config = {
        "name": "Modern Tech Resume",
        "industry": "technology",
        "layout": {
            "type": "modern",
            "columns": 2,
            "sections": ["header", "technical_skills", "experience", "projects", "education"]
        },
        "styling": {
            "colors": {
                "primary": "#2563eb",
                "secondary": "#64748b", 
                "accent": "#0ea5e9"
            },
            "fonts": {
                "primary": "Inter",
                "secondary": "Inter"
            }
        }
    }
    
    print("📐 Template Configuration:")
    print(json.dumps(template_config, indent=2))
    
    print(f"\n🎨 Generated CSS Preview:")
    css_preview = f"""
.resume-template {{
    font-family: '{template_config['styling']['fonts']['primary']}', sans-serif;
    color: {template_config['styling']['colors']['primary']};
    max-width: 8.5in;
    margin: 0 auto;
}}

.resume-header {{
    text-align: center;
    border-bottom: 2px solid {template_config['styling']['colors']['accent']};
    padding-bottom: 15px;
}}

.section-title {{
    color: {template_config['styling']['colors']['accent']};
    font-weight: bold;
    border-bottom: 1px solid {template_config['styling']['colors']['secondary']};
}}

.technical-skills {{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}}
    """
    
    print(css_preview)

async def main():
    """Run all AI feature demos"""
    print("🚀 PROMPTCV AI FEATURES DEMONSTRATION")
    print("=" * 60)
    print("This demo showcases the new AI-powered features:")
    print("1. AI Resume Optimization")
    print("2. AI Cover Letter Generator") 
    print("3. Advanced Template Builder")
    print("=" * 60)
    
    # Run demos
    await demo_ai_optimization()
    await demo_cover_letter_generator()
    demo_template_builder()
    
    print("\n\n🎉 DEMO COMPLETE!")
    print("=" * 60)
    print("Ready to revolutionize your job search with AI? 🚀")
    print("Start the backend server and visit the /ai-features page!")

if __name__ == "__main__":
    asyncio.run(main())
