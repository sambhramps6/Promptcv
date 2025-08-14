import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    # PostgreSQL Database Configuration
    DATABASE_URL = os.getenv(
        "DATABASE_URL", 
        "postgresql://postgres:gw@localhost:5432/promptcv"
    )
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-change-in-production")
    OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
    RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID")
    RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET")
    
    # AI Features Configuration
    AI_MODEL = os.getenv("AI_MODEL", "gpt-4")
    MAX_TOKENS = int(os.getenv("MAX_TOKENS", "2000"))
    TEMPERATURE = float(os.getenv("TEMPERATURE", "0.7"))
    
    # ATS Configuration
    ATS_KEYWORDS_API = os.getenv("ATS_KEYWORDS_API", "")
    INDUSTRY_KEYWORDS_DB = os.getenv("INDUSTRY_KEYWORDS_DB", "keywords.json")
    
    # Cover Letter Settings
    COMPANY_RESEARCH_API = os.getenv("COMPANY_RESEARCH_API", "")
    JOB_BOARD_API = os.getenv("JOB_BOARD_API", "")
    
    # Template Builder Settings
    MAX_TEMPLATE_SIZE = int(os.getenv("MAX_TEMPLATE_SIZE", "5242880"))  # 5MB
    ALLOWED_FONTS = ["Arial", "Helvetica", "Times New Roman", "Calibri", "Open Sans", "Roboto"]
    DEFAULT_COLORS = ["#000000", "#333333", "#666666", "#0066CC", "#FF6B00", "#28A745", "#DC3545"]

settings = Settings()
