from sqlalchemy.orm import Session
from sqlalchemy import and_
from datetime import datetime, timedelta
from app.models.models import User, Note, Reminder
from app.schemas.schemas import (
    UserCreate, NoteCreate, NoteUpdate, ReminderCreate, ReminderUpdate
)
from app.core.security import hash_password, verify_password


class UserService:
    @staticmethod
    def create_user(db: Session, user: UserCreate) -> User:
        hashed_password = hash_password(user.password)
        db_user = User(
            username=user.username,
            email=user.email,
            hashed_password=hashed_password
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user

    @staticmethod
    def get_user_by_email(db: Session, email: str) -> User:
        return db.query(User).filter(User.email == email).first()

    @staticmethod
    def get_user_by_username(db: Session, username: str) -> User:
        return db.query(User).filter(User.username == username).first()

    @staticmethod
    def get_user_by_id(db: Session, user_id: int) -> User:
        return db.query(User).filter(User.id == user_id).first()

    @staticmethod
    def verify_user_credentials(db: Session, email: str, password: str) -> User:
        user = UserService.get_user_by_email(db, email)
        if not user or not verify_password(password, user.hashed_password):
            return None
        return user


class NoteService:
    @staticmethod
    def create_note(db: Session, user_id: int, note: NoteCreate) -> Note:
        db_note = Note(
            user_id=user_id,
            title=note.title,
            content=note.content
        )
        db.add(db_note)
        db.commit()
        db.refresh(db_note)
        return db_note

    @staticmethod
    def get_note(db: Session, note_id: int, user_id: int) -> Note:
        return db.query(Note).filter(
            and_(Note.id == note_id, Note.user_id == user_id)
        ).first()

    @staticmethod
    def get_user_notes(db: Session, user_id: int):
        return db.query(Note).filter(Note.user_id == user_id).all()

    @staticmethod
    def update_note(db: Session, note: Note, note_update: NoteUpdate) -> Note:
        if note_update.title is not None:
            note.title = note_update.title
        if note_update.content is not None:
            note.content = note_update.content
        note.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(note)
        return note

    @staticmethod
    def delete_note(db: Session, note: Note) -> bool:
        db.delete(note)
        db.commit()
        return True


class ReminderService:
    @staticmethod
    def create_reminder(db: Session, user_id: int, reminder: ReminderCreate) -> Reminder:
        db_reminder = Reminder(
            user_id=user_id,
            note_id=reminder.note_id,
            reminder_date=reminder.reminder_date
        )
        db.add(db_reminder)
        db.commit()
        db.refresh(db_reminder)
        return db_reminder

    @staticmethod
    def get_reminder(db: Session, reminder_id: int, user_id: int) -> Reminder:
        return db.query(Reminder).filter(
            and_(Reminder.id == reminder_id, Reminder.user_id == user_id)
        ).first()

    @staticmethod
    def get_user_reminders(db: Session, user_id: int):
        return db.query(Reminder).filter(Reminder.user_id == user_id).all()

    @staticmethod
    def get_pending_reminders(db: Session):
        """Get all reminders that should be sent"""
        now = datetime.utcnow()
        return db.query(Reminder).filter(
            and_(
                Reminder.is_sent == False,
                Reminder.reminder_date <= now
            )
        ).all()

    @staticmethod
    def update_reminder(db: Session, reminder: Reminder, reminder_update: ReminderUpdate) -> Reminder:
        if reminder_update.reminder_date is not None:
            reminder.reminder_date = reminder_update.reminder_date
        if reminder_update.is_sent is not None:
            reminder.is_sent = reminder_update.is_sent
            if reminder_update.is_sent:
                reminder.sent_at = datetime.utcnow()
        reminder.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(reminder)
        return reminder

    @staticmethod
    def delete_reminder(db: Session, reminder: Reminder) -> bool:
        db.delete(reminder)
        db.commit()
        return True

    @staticmethod
    def mark_reminder_as_sent(db: Session, reminder: Reminder) -> Reminder:
        reminder.is_sent = True
        reminder.sent_at = datetime.utcnow()
        db.commit()
        db.refresh(reminder)
        return reminder
