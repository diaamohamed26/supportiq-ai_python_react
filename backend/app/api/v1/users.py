from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User

router = APIRouter(prefix="/users", tags=["User Management"])


def require_admin(user: User):
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Administrator access required.")
    return user


def serialize_user(user: User):
    return {
        "id": user.id,
        "full_name": user.full_name,
        "email": user.email,
        "role": user.role,
        "is_active": user.is_active,
        "is_verified": user.is_verified,
        "created_at": user.created_at,
    }


@router.get("")
def list_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_admin(current_user)

    users = db.query(User).order_by(User.created_at.desc()).all()
    return [serialize_user(user) for user in users]


@router.patch("/{user_id}")
def update_user(
    user_id: int,
    data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    admin = require_admin(current_user)

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found.")

    allowed_fields = {"role", "is_active", "is_verified"}

    if not data or not set(data.keys()).issubset(allowed_fields):
        raise HTTPException(
            status_code=400,
            detail="Only role, is_active, and is_verified can be updated.",
        )

    new_role = data.get("role", user.role)
    new_active = data.get("is_active", user.is_active)

    if new_role not in {"admin", "agent", "customer"}:
        raise HTTPException(status_code=400, detail="Invalid user role.")

    if not isinstance(new_active, bool):
        raise HTTPException(status_code=400, detail="is_active must be a boolean.")

    if user.id == admin.id and (new_role != "admin" or not new_active):
        raise HTTPException(
            status_code=400,
            detail="You cannot deactivate or demote your own account.",
        )

    # Do not allow the last active administrator to lose admin access.
    losing_admin_access = (
        user.role == "admin"
        and (new_role != "admin" or not new_active)
    )

    if losing_admin_access:
        active_admins = (
            db.query(User)
            .filter(
                User.role == "admin",
                User.is_active.is_(True),
            )
            .count()
        )

        if active_admins <= 1:
            raise HTTPException(
                status_code=400,
                detail="The platform must have at least one active administrator.",
            )

    user.role = new_role
    user.is_active = new_active

    if "is_verified" in data:
        if not isinstance(data["is_verified"], bool):
            raise HTTPException(status_code=400, detail="is_verified must be a boolean.")
        user.is_verified = data["is_verified"]

    db.commit()
    db.refresh(user)

    return {
        "message": "User updated successfully.",
        "user": serialize_user(user),
        "updated_at": datetime.now(timezone.utc),
    }
