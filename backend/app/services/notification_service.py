
from sqlalchemy import select, update
from sqlalchemy.orm import Session

from app.models.notification import Notification


class NotificationService:
    def __init__(self, db: Session):
        self.db = db

    def list_notifications(self, user_id: int):
        statement = (
            select(Notification)
            .where(Notification.user_id == user_id)
            .order_by(Notification.created_at.desc())
        )

        notifications = list(self.db.scalars(statement).all())

        unread_count = sum(
            1 for notification in notifications if not notification.is_read
        )

        return {
            "notifications": notifications,
            "unread_count": unread_count,
        }

    def mark_as_read(self, user_id: int, notification_id: int):
        statement = select(Notification).where(
            Notification.id == notification_id,
            Notification.user_id == user_id,
        )

        notification = self.db.scalar(statement)

        if not notification:
            return None

        notification.is_read = True
        self.db.commit()
        self.db.refresh(notification)

        return notification

    def mark_all_as_read(self, user_id: int):
        statement = (
            update(Notification)
            .where(
                Notification.user_id == user_id,
                Notification.is_read.is_(False),
            )
            .values(is_read=True)
        )

        result = self.db.execute(statement)
        self.db.commit()

        return {
            "message": "All notifications marked as read.",
            "updated_count": result.rowcount,
        }
