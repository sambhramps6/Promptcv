"""
Activity logging service for tracking user activities in the admin dashboard.
"""

from sqlalchemy.orm import Session
from app.db.models import Activity, User
from datetime import datetime
import json
from typing import Optional, Dict, Any

class ActivityLogger:
    @staticmethod
    def log_activity(
        db: Session,
        user_id: int,
        activity_type: str,
        description: str,
        metadata: Optional[Dict[str, Any]] = None
    ):
        """Log a user activity to the database."""
        try:
            activity = Activity(
                user_id=user_id,
                activity_type=activity_type,
                description=description,
                activity_data=json.dumps(metadata) if metadata else None,
                created_at=datetime.utcnow()
            )
            db.add(activity)
            db.commit()
            return activity
        except Exception as e:
            db.rollback()
            print(f"Error logging activity: {e}")
            return None

    @staticmethod
    def log_user_registration(db: Session, user_id: int, email: str):
        """Log user registration activity."""
        return ActivityLogger.log_activity(
            db=db,
            user_id=user_id,
            activity_type="user_registered",
            description=f"New user registered: {email}",
            metadata={"email": email}
        )

    @staticmethod
    def log_payment_received(db: Session, user_id: int, amount: int, user_email: str):
        """Log payment received activity."""
        return ActivityLogger.log_activity(
            db=db,
            user_id=user_id,
            activity_type="payment_received",
            description=f"Payment received: ₹{amount} from {user_email}",
            metadata={"amount": amount, "email": user_email}
        )

    @staticmethod
    def log_resume_created(db: Session, user_id: int, user_email: str):
        """Log resume creation activity."""
        return ActivityLogger.log_activity(
            db=db,
            user_id=user_id,
            activity_type="resume_created",
            description=f"New resume created by {user_email}",
            metadata={"email": user_email}
        )

    @staticmethod
    def log_resume_updated(db: Session, user_id: int, user_email: str):
        """Log resume update activity."""
        return ActivityLogger.log_activity(
            db=db,
            user_id=user_id,
            activity_type="resume_updated",
            description=f"Resume updated by {user_email}",
            metadata={"email": user_email}
        )

    @staticmethod
    def log_user_login(db: Session, user_id: int, user_email: str):
        """Log user login activity."""
        return ActivityLogger.log_activity(
            db=db,
            user_id=user_id,
            activity_type="login",
            description=f"User logged in: {user_email}",
            metadata={"email": user_email}
        )

    @staticmethod
    def get_recent_activities(db: Session, limit: int = 10):
        """Get recent activities for admin dashboard."""
        activities = (
            db.query(Activity)
            .join(User)
            .order_by(Activity.created_at.desc())
            .limit(limit)
            .all()
        )
        
        return [
            {
                "id": activity.id,
                "description": activity.description,
                "activity_type": activity.activity_type,
                "created_at": activity.created_at.isoformat(),
                "user_email": activity.user.email if activity.user else "Unknown",
                "metadata": json.loads(activity.activity_data) if activity.activity_data else {}
            }
            for activity in activities
        ]
