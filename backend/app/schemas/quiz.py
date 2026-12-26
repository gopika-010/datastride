from pydantic import BaseModel

class QuizSubmitSchema(BaseModel):
    userId: str
    lessonId: str
    score: int
    totalQuestions: int

class QuizResultResponse(BaseModel):
    userId: str
    lessonId: str
    score: int
    totalQuestions: int
    percentage: float
    attemptedAt: str
