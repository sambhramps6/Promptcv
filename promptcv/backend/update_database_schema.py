#!/usr/bin/env python3
"""
Database update script to add new tables for activity tracking and AI features.
"""

from app.db.base import Base
from app.db.session import engine
from app.db.models import Activity, AIOptimization, CoverLetter, CustomTemplate, ATSScore

def update_database():
    """Create new tables if they don't exist."""
    try:
        print("Updating database schema...")
        
        # Create all tables (will only create new ones, won't affect existing)
        Base.metadata.create_all(bind=engine)
        
        print("Database schema updated successfully!")
        print("New tables created:")
        print("- activities (for activity tracking)")
        print("- ai_optimizations (for AI resume optimization)")
        print("- cover_letters (for AI cover letter generation)")
        print("- custom_templates (for advanced template builder)")
        print("- ats_scores (for ATS scoring)")
        
    except Exception as e:
        print(f"Error updating database: {e}")

if __name__ == "__main__":
    update_database()
