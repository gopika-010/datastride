from pydantic import BaseModel
from typing import List, Optional, Any, Dict

class QuizQuestionSchema(BaseModel):
    question: str
    options: List[str]
    correctIdx: int
    explanation: str

class LessonSchema(BaseModel):
    lessonId: str
    id: Optional[str] = None
    moduleId: str
    category: Optional[str] = None
    lessonTitle: str
    title: Optional[str] = None
    lessonNumber: int
    lessonContent: Any
    concept: Optional[Any] = None
    codeExamples: List[Any] = []
    exampleCode: Optional[str] = None
    codingChallenge: Dict[str, Any] = {}
    practicePrompt: Optional[str] = None
    practiceStarterCode: Optional[str] = None
    practiceSolutionAssertion: Optional[str] = None
    quizQuestions: List[QuizQuestionSchema] = []
    reasoningQuestion: Optional[Any] = None
    finalAssessment: Optional[Any] = None
    estimatedDuration: str
    duration: Optional[str] = None
    xpReward: Optional[int] = 30

class LessonResponse(LessonSchema):
    pass
