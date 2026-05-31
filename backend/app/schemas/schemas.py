from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, List


# User Schemas
class UserCreate(BaseModel):
    username: str = Field(..., min_length=3, max_length=255)
    email: EmailStr
    password: str = Field(..., min_length=8)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    username: Optional[str] = Field(None, min_length=3, max_length=255)
    email: Optional[EmailStr] = None


class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


# Note Schemas
class NoteCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    content: Optional[str] = None


class NoteUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=255)
    content: Optional[str] = None


class NoteResponse(BaseModel):
    id: int
    user_id: int
    title: str
    content: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# Reminder Schemas
class ReminderCreate(BaseModel):
    note_id: int
    reminder_date: datetime = Field(..., description="When to remind the user")


class ReminderUpdate(BaseModel):
    reminder_date: Optional[datetime] = None
    is_sent: Optional[bool] = None


class ReminderResponse(BaseModel):
    id: int
    user_id: int
    note_id: int
    reminder_date: datetime
    is_sent: bool
    sent_at: Optional[datetime]
    created_at: datetime

    class Config:
        from_attributes = True


# Token Schemas
class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenRefresh(BaseModel):
    refresh_token: str


# Combined Response with Note
class NoteWithReminder(BaseModel):
    id: int
    user_id: int
    title: str
    content: Optional[str]
    reminder: Optional[ReminderResponse] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
