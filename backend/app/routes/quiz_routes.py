from typing import List
from fastapi import APIRouter
from backend.app.schemas.quiz import QuizSubmitSchema, QuizResultResponse
from backend.app.services.quiz_service import QuizService

router = APIRouter(prefix="/api/quizzes", tags=["Quizzes"])

@router.get("", response_model=List[QuizResultResponse])
async def get_all_quizzes():
    return await QuizService.get_all_quizzes()

@router.post("", response_model=QuizResultResponse)
@router.post("/submit", response_model=QuizResultResponse)
async def submit_quiz(data: QuizSubmitSchema):
    return await QuizService.submit_quiz(
        user_id=data.userId,
        lesson_id=data.lessonId,
        score=data.score,
        total_questions=data.totalQuestions
    )

@router.get("/user/{user_id}", response_model=List[QuizResultResponse])
async def get_user_quiz_scores(user_id: str):
    return await QuizService.get_user_quiz_scores(user_id)

@router.get("/{quiz_id}", response_model=QuizResultResponse)
async def get_quiz_by_id(quiz_id: str):
    return await QuizService.get_quiz_by_id(quiz_id)

@router.delete("/{quiz_id}")
async def delete_quiz(quiz_id: str):
    return await QuizService.delete_quiz(quiz_id)

