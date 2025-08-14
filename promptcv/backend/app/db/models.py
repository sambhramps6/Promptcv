from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime, Text
from sqlalchemy.orm import relationship
from app.db.base import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    is_admin = Column(Boolean, default=False)
    is_premium = Column(Boolean, default=False)
    reset_token = Column(String, nullable=True)
    reset_token_expires = Column(DateTime, nullable=True)
    resumes = relationship("Resume", back_populates="user")
    payments = relationship("Payment", back_populates="user")

class Resume(Base):
    __tablename__ = "resumes"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    data = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    user = relationship("User", back_populates="resumes")

class Payment(Base):
    __tablename__ = "payments"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    amount = Column(Integer)
    status = Column(String)
    razorpay_order_id = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    user = relationship("User", back_populates="payments")

class Template(Base):
    __tablename__ = "templates"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True)
    json = Column(Text)
    css = Column(Text)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

class AIOptimization(Base):
    __tablename__ = "ai_optimizations"
    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"))
    optimization_type = Column(String)  # 'bullet_points', 'keywords', 'ats_score', 'grammar'
    original_content = Column(Text)
    optimized_content = Column(Text)
    score = Column(Integer, nullable=True)  # For ATS scoring
    created_at = Column(DateTime, default=datetime.utcnow)
    resume = relationship("Resume")

class CoverLetter(Base):
    __tablename__ = "cover_letters"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=True)
    job_title = Column(String)
    company_name = Column(String)
    job_description = Column(Text)
    tone = Column(String)  # 'formal', 'casual', 'creative'
    industry = Column(String)
    content = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    user = relationship("User")
    resume = relationship("Resume")

class CustomTemplate(Base):
    __tablename__ = "custom_templates"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String)
    template_data = Column(Text)  # JSON data for template structure
    css_styles = Column(Text)
    color_scheme = Column(String)
    font_family = Column(String)
    layout_type = Column(String)
    industry = Column(String, nullable=True)
    is_public = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    user = relationship("User")

class ATSScore(Base):
    __tablename__ = "ats_scores"
    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"))
    overall_score = Column(Integer)
    keyword_score = Column(Integer)
    format_score = Column(Integer)
    readability_score = Column(Integer)
    suggestions = Column(Text)  # JSON array of improvement suggestions
    industry = Column(String)
    analyzed_at = Column(DateTime, default=datetime.utcnow)
    resume = relationship("Resume")

class Activity(Base):
    __tablename__ = "activities"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    activity_type = Column(String)  # 'user_registered', 'payment_received', 'resume_created', 'resume_updated', 'login'
    description = Column(String)
    activity_data = Column(Text)  # JSON string for additional data
    created_at = Column(DateTime, default=datetime.utcnow)
    user = relationship("User")

class Testimonial(Base):
    __tablename__ = "testimonials"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String, nullable=False)
    job_title = Column(String, nullable=True)
    company = Column(String, nullable=True)
    rating = Column(Integer, nullable=False)  # 1-5 stars
    review = Column(Text, nullable=False)
    achievement = Column(String, nullable=True)  # e.g., "Hired in 2 weeks"
    is_featured = Column(Boolean, default=False)  # For highlighting on homepage
    is_approved = Column(Boolean, default=False)  # Admin approval required
    created_at = Column(DateTime, default=datetime.utcnow)
    user = relationship("User")

class AppSettings(Base):
    __tablename__ = "app_settings"
    id = Column(Integer, primary_key=True, index=True)
    setting_key = Column(String, unique=True, index=True)
    setting_value = Column(String)
    description = Column(String)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
