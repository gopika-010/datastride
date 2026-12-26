from typing import Optional, List
from pydantic import BaseModel

class PracticeProgressBase(BaseModel):
    userId: str
    topic: str
    completedChallenges: int = 0
    accuracy: float = 100.0
    xpEarned: int = 0

class PracticeProgressCreate(PracticeProgressBase):
    pass

class PracticeProgressResponse(PracticeProgressBase):
    id: str
    updatedAt: str
