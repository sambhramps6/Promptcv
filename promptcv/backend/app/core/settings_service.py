"""
Application Settings Service for managing platform-wide settings.
"""

from sqlalchemy.orm import Session
from app.db.models import AppSettings
from typing import Optional, Dict, Any
import json

class SettingsService:
    @staticmethod
    def get_setting(db: Session, key: str, default_value: Any = None) -> Any:
        """Get a setting value by key."""
        setting = db.query(AppSettings).filter(AppSettings.setting_key == key).first()
        if setting:
            # Try to parse as JSON, fallback to string
            try:
                return json.loads(setting.setting_value)
            except (json.JSONDecodeError, TypeError):
                return setting.setting_value
        return default_value

    @staticmethod
    def set_setting(db: Session, key: str, value: Any, description: str = None) -> AppSettings:
        """Set a setting value by key."""
        setting = db.query(AppSettings).filter(AppSettings.setting_key == key).first()
        
        # Convert value to JSON string for storage
        if isinstance(value, (dict, list, bool)):
            value_str = json.dumps(value)
        else:
            value_str = str(value)
        
        if setting:
            setting.setting_value = value_str
            if description:
                setting.description = description
        else:
            setting = AppSettings(
                setting_key=key,
                setting_value=value_str,
                description=description or f"Setting for {key}"
            )
            db.add(setting)
        
        db.commit()
        db.refresh(setting)
        return setting

    @staticmethod
    def get_all_settings(db: Session) -> Dict[str, Any]:
        """Get all settings as a dictionary."""
        settings = db.query(AppSettings).all()
        result = {}
        for setting in settings:
            try:
                result[setting.setting_key] = json.loads(setting.setting_value)
            except (json.JSONDecodeError, TypeError):
                result[setting.setting_key] = setting.setting_value
        return result

    @staticmethod
    def initialize_default_settings(db: Session):
        """Initialize default settings if they don't exist."""
        default_settings = [
            ("maintenance_mode", False, "Enable maintenance mode to disable user access"),
            ("allow_registration", True, "Allow new users to register"),
            ("max_free_resumes", 3, "Maximum number of resumes for free users"),
            ("openai_enabled", False, "Enable OpenAI integration"),
            ("email_notifications", True, "Enable email notifications"),
        ]
        
        for key, value, description in default_settings:
            existing = db.query(AppSettings).filter(AppSettings.setting_key == key).first()
            if not existing:
                SettingsService.set_setting(db, key, value, description)

    @staticmethod
    def is_maintenance_mode(db: Session) -> bool:
        """Check if maintenance mode is enabled."""
        return SettingsService.get_setting(db, "maintenance_mode", False)

    @staticmethod
    def is_registration_allowed(db: Session) -> bool:
        """Check if new user registration is allowed."""
        return SettingsService.get_setting(db, "allow_registration", True)
