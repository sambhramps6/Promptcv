"""
Database update script to add new AI features tables
"""
import os
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.db.session import engine
from app.db.base import Base
from app.db.models import *

def update_database():
    """Create new tables for AI features"""
    print("Creating new tables for AI features...")
    
    try:
        # This will create all tables defined in models.py
        Base.metadata.create_all(bind=engine)
        print("✅ Database tables created successfully!")
        
        # Verify tables were created
        from sqlalchemy import inspect
        inspector = inspect(engine)
        tables = inspector.get_table_names()
        
        new_tables = [
            'ai_optimizations',
            'cover_letters', 
            'custom_templates',
            'ats_scores'
        ]
        
        for table in new_tables:
            if table in tables:
                print(f"✅ Table '{table}' created successfully")
            else:
                print(f"❌ Table '{table}' was not created")
                
    except Exception as e:
        print(f"❌ Error creating tables: {e}")
        return False
    
    return True

if __name__ == "__main__":
    success = update_database()
    if success:
        print("\n🎉 Database update completed successfully!")
        print("New AI features are now available:")
        print("- AI Resume Optimization")
        print("- AI Cover Letter Generator") 
        print("- Advanced Template Builder")
    else:
        print("\n💥 Database update failed!")
        sys.exit(1)
