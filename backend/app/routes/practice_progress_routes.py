from typing import List, Optional
from fastapi import APIRouter
from backend.app.schemas.practice_progress import PracticeProgressCreate, PracticeProgressResponse
from backend.app.services.practice_progress_service import PracticeProgressService

router = APIRouter(prefix="/api", tags=["Practice Progress"])

@router.get("/practice-progress", response_model=List[PracticeProgressResponse])
@router.get("/skills/progress", response_model=List[PracticeProgressResponse])
async def get_practice_progress_list(userId: Optional[str] = None):
    if userId:
        return await PracticeProgressService.get_user_practice_progress(userId)
    return await PracticeProgressService.get_all_practice_progress()

@router.get("/practice-progress/user/{user_id}", response_model=List[PracticeProgressResponse])
async def get_user_practice_progress(user_id: str):
    return await PracticeProgressService.get_user_practice_progress(user_id)

@router.post("/practice-progress", response_model=PracticeProgressResponse, status_code=201)
@router.post("/skills/progress", response_model=PracticeProgressResponse, status_code=201)
async def save_practice_progress(data: PracticeProgressCreate):
    return await PracticeProgressService.save_practice_progress(
        user_id=data.userId,
        topic=data.topic,
        challenges=data.completedChallenges or 1,
        accuracy=data.accuracy or 100.0,
        xp=data.xpEarned or 20
    )

@router.delete("/practice-progress/{record_id}")
async def delete_practice_progress(record_id: str):
    return await PracticeProgressService.delete_practice_progress(record_id)
