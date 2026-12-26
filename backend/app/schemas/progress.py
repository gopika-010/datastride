from pydantic import BaseModel
from typing import List, Optional

class LearningProgressSchema(BaseModel):
    userId: str
    moduleId: str
    completedLessons: List[str] = []
    currentLesson: Optional[str] = ""
    completionPercentage: float = 0.0
    moduleStatus: str = "not_started"
    lastStudied: Optional[str] = ""
    studyTime: int = 0

class UpdateLessonCompletionSchema(BaseModel):
    lessonId: str
    quizScore: Optional[int] = None
    codingPassed: Optional[bool] = None
    xpAward: Optional[int] = 30

class UpdateStudyTimeSchema(BaseModel):
    seconds: int

class PracticeProgressSchema(BaseModel):
    userId: str
    topic: str
    completedChallenges: List[str] = []
    accuracy: float = 0.0
    xpEarned: int = 0
