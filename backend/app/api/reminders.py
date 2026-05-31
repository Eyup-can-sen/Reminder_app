from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.api.users import get_current_user
from app.schemas.schemas import (
    ReminderCreate, ReminderUpdate, ReminderResponse
)
from app.services.services import ReminderService, NoteService
from typing import List

router = APIRouter(prefix="/reminders", tags=["reminders"])


@router.post("", response_model=ReminderResponse)
def create_reminder(
    reminder: ReminderCreate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a reminder for a note"""
    # Check if note exists and belongs to user
    note = NoteService.get_note(db, reminder.note_id, current_user.id)
    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Not bulunamadı"
        )
    
    # Check if reminder already exists for this note
    existing_reminder = next(
        (r for r in note.reminder if r.note_id == reminder.note_id),
        None
    )
    if existing_reminder:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Bu not için zaten bir hatırlatma var"
        )
    
    new_reminder = ReminderService.create_reminder(db, current_user.id, reminder)
    return new_reminder


@router.get("", response_model=List[ReminderResponse])
def get_reminders(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all reminders for current user"""
    reminders = ReminderService.get_user_reminders(db, current_user.id)
    return reminders


@router.get("/{reminder_id}", response_model=ReminderResponse)
def get_reminder(
    reminder_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific reminder"""
    reminder = ReminderService.get_reminder(db, reminder_id, current_user.id)
    
    if not reminder:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Hatırlatma bulunamadı"
        )
    
    return reminder


@router.put("/{reminder_id}", response_model=ReminderResponse)
def update_reminder(
    reminder_id: int,
    reminder_update: ReminderUpdate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a reminder"""
    reminder = ReminderService.get_reminder(db, reminder_id, current_user.id)
    
    if not reminder:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Hatırlatma bulunamadı"
        )
    
    updated_reminder = ReminderService.update_reminder(db, reminder, reminder_update)
    return updated_reminder


@router.delete("/{reminder_id}")
def delete_reminder(
    reminder_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a reminder"""
    reminder = ReminderService.get_reminder(db, reminder_id, current_user.id)
    
    if not reminder:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Hatırlatma bulunamadı"
        )
    
    ReminderService.delete_reminder(db, reminder)
    return {"message": "Hatırlatma başarıyla silindi"}
