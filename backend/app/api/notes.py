from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.api.users import get_current_user
from app.schemas.schemas import (
    NoteCreate, NoteUpdate, NoteResponse, NoteWithReminder
)
from app.services.services import NoteService
from typing import List

router = APIRouter(prefix="/notes", tags=["notes"])


@router.post("", response_model=NoteResponse)
def create_note(
    note: NoteCreate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new note"""
    new_note = NoteService.create_note(db, current_user.id, note)
    return new_note


@router.get("", response_model=List[NoteWithReminder])
def get_notes(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all notes for current user"""
    notes = NoteService.get_user_notes(db, current_user.id)
    return notes


@router.get("/{note_id}", response_model=NoteWithReminder)
def get_note(
    note_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific note"""
    note = NoteService.get_note(db, note_id, current_user.id)
    
    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Not bulunamadı"
        )
    
    return note


@router.put("/{note_id}", response_model=NoteResponse)
def update_note(
    note_id: int,
    note_update: NoteUpdate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a note"""
    note = NoteService.get_note(db, note_id, current_user.id)
    
    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Not bulunamadı"
        )
    
    updated_note = NoteService.update_note(db, note, note_update)
    return updated_note


@router.delete("/{note_id}")
def delete_note(
    note_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a note"""
    note = NoteService.get_note(db, note_id, current_user.id)
    
    if not note:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Not bulunamadı"
        )
    
    NoteService.delete_note(db, note)
    return {"message": "Not başarıyla silindi"}
