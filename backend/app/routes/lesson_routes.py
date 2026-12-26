from typing import List, Optional
from fastapi import APIRouter
from backend.app.schemas.lesson import LessonResponse
from backend.app.services.lesson_service import LessonService

router = APIRouter(prefix="/api", tags=["Lessons"])

@router.get("/lessons")
async def get_all_lessons(moduleId: Optional[str] = None):
    lessons = await LessonService.get_all_lessons(moduleId)
    return {"lessons": lessons, "status": "ok"}

@router.post("/lessons", response_model=LessonResponse, status_code=201)
async def create_lesson(data: dict):
    return await LessonService.create_lesson(data)

@router.get("/modules/{module_id}/lessons", response_model=List[LessonResponse])
async def get_lessons_by_module(module_id: str):
    return await LessonService.get_lessons_by_module(module_id)

@router.get("/lessons/{lesson_id}", response_model=LessonResponse)
async def get_lesson_by_id(lesson_id: str):
    return await LessonService.get_lesson_by_id(lesson_id)

@router.put("/lessons/{lesson_id}", response_model=LessonResponse)
async def update_lesson(lesson_id: str, data: dict):
    return await LessonService.update_lesson(lesson_id, data)

@router.delete("/lessons/{lesson_id}")
async def delete_lesson(lesson_id: str):
    return await LessonService.delete_lesson(lesson_id)

