from fastapi import Depends, HTTPException, status

from app.core.dependencies import get_current_user


def require_roles(*allowed_roles: str):

    def role_checker(user=Depends(get_current_user)):

        if user.role not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You don't have permission to access this resource",
            )

        return user

    return role_checker