from pydantic import BaseModel, EmailStr
from typing import Optional, List

class UserBase(BaseModel):
    email: EmailStr
    name: str
    profilePhoto: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    profilePhoto: Optional[str] = None
    accountStatus: Optional[str] = None
    xp: Optional[int] = None
    streak: Optional[int] = None
    studyTime: Optional[int] = None
    timeSpent: Optional[int] = None

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    profilePhoto: Optional[str] = None
    joinedDate: Optional[str] = None
    lastLogin: Optional[str] = None
    accountStatus: str = "active"
    xp: int = 0
    streak: int = 0
    studyTime: int = 0
    timeSpent: int = 0
    quizCompleted: bool = False
    achievements: List[str] = []

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
