#!/usr/bin/env python3
"""
Script to add sample activity data to the database for testing the admin dashboard.
"""

from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.db.models import User
from app.core.activity_logger import ActivityLogger
from datetime import datetime, timedelta

def add_sample_activities():
    db = SessionLocal()
    try:
        # Get existing users
        users = db.query(User).all()
        if not users:
            print("No users found in database. Please register some users first.")
            return
        
        # Create some sample activities
        print("Adding sample activities...")
        
        # Simulate various activities
        if len(users) > 0:
            # Recent user login
            ActivityLogger.log_user_login(db, users[0].id, users[0].email)
            
        if len(users) > 1:
            # Payment received
            ActivityLogger.log_payment_received(db, users[1].id, 99, users[1].email)
            
        if len(users) > 0:
            # Resume created
            ActivityLogger.log_resume_created(db, users[0].id, users[0].email)
            
        if len(users) > 2:
            # Another user login
            ActivityLogger.log_user_login(db, users[2].id, users[2].email)
            
        if len(users) > 1:
            # Resume updated
            ActivityLogger.log_resume_updated(db, users[1].id, users[1].email)
        
        print("Sample activities added successfully!")
        print("You can now see dynamic recent activities in the admin dashboard.")
            
    except Exception as e:
        print(f"Error adding sample activities: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    add_sample_activities()
