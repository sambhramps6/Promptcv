from fastapi import Request, HTTPException, status
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from app.db.session import get_db_no_dependency
from app.core.settings_service import SettingsService
from jose import jwt, JWTError
from app.core.config import settings

async def maintenance_middleware(request: Request, call_next):
    """
    Middleware to check if the application is in maintenance mode.
    Admin users can still access the application during maintenance.
    """
    
    # Skip maintenance check for health checks and static files
    if request.url.path in ["/", "/health", "/docs", "/redoc", "/openapi.json"]:
        response = await call_next(request)
        return response
    
    # Skip maintenance check for admin endpoints (they need to work to disable maintenance)
    if request.url.path.startswith("/admin"):
        response = await call_next(request)
        return response
    
    try:
        # Get database session
        db = next(get_db_no_dependency())
        
        # Check if maintenance mode is enabled
        settings_service = SettingsService(db)
        maintenance_mode = settings_service.get_setting("maintenance_mode", default=False)
        
        if maintenance_mode:
            # Check if user is admin
            authorization = request.headers.get("Authorization")
            if authorization and authorization.startswith("Bearer "):
                token = authorization.split(" ")[1]
                try:
                    payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
                    user_id = payload.get("sub")
                    if user_id:
                        from app.db.models import User
                        user = db.query(User).filter(User.id == int(user_id)).first()
                        if user and user.is_admin:
                            # Admin user, allow access
                            response = await call_next(request)
                            return response
                except (JWTError, ValueError):
                    pass
            
            # Not an admin or no valid token, return maintenance response
            return JSONResponse(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                content={
                    "detail": "The application is currently under maintenance. Please try again later.",
                    "maintenance_mode": True
                }
            )
        
        db.close()
        
    except Exception as e:
        # If there's any error checking maintenance mode, continue normally
        pass
    
    response = await call_next(request)
    return response
