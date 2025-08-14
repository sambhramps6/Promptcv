#!/usr/bin/env python3
"""
Quick script to initialize settings and test the settings functionality
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.db.base import Base
from app.db.session import engine, SessionLocal
from app.core.settings_service import SettingsService

def init_settings():
    """Initialize the database and default settings"""
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("Tables created successfully")
    
    # Initialize settings
    db = SessionLocal()
    try:
        settings_service = SettingsService(db)
        
        # Initialize default settings
        settings_service.initialize_default_settings()
        print("Default settings initialized")
        
        # Test getting settings
        maintenance_mode = settings_service.get_setting("maintenance_mode")
        allow_registration = settings_service.get_setting("allow_registration")
        
        print(f"Current settings:")
        print(f"  - Maintenance Mode: {maintenance_mode}")
        print(f"  - Allow Registration: {allow_registration}")
        
    except Exception as e:
        print(f"Error initializing settings: {e}")
        import traceback
        traceback.print_exc()
    finally:
        db.close()

if __name__ == "__main__":
    init_settings()
