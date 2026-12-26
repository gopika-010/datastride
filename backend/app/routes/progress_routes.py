from fastapi import APIRouter
from backend.app.schemas.progress import UpdateLessonCompletionSchema, UpdateStudyTimeSchema
from backend.app.services.progress_service import ProgressService

router = APIRouter(prefix="/api/progress", tags=["Learning Progress"])

@router.get("/{user_id}")
async def get_progress(user_id: str):
    return await ProgressService.get_user_learning_progress(user_id)

@router.post("")
@router.post("/{user_id}/update")
async def update_progress_generic(user_id: str, data: dict):
    return await ProgressService.update_generic_progress(user_id, data)

@router.post("/{user_id}/modules/{module_id}/complete-lesson")
async def update_lesson_completion(user_id: str, module_id: str, data: UpdateLessonCompletionSchema):
    return await ProgressService.update_lesson_completion(
        user_id=user_id,
        module_id=module_id,
        lesson_id=data.lessonId,
        xp_award=data.xpAward or 30
    )

@router.put("/{user_id}/modules/{module_id}/study-time")
async def update_study_time(user_id: str, module_id: str, data: UpdateStudyTimeSchema):
    return await ProgressService.update_study_time(
        user_id=user_id,
        module_id=module_id,
        seconds=data.seconds
    )

@router.delete("/{progress_id}")
async def delete_progress_record(progress_id: str):
    from backend.app.database import get_learning_progress_collection
    col = get_learning_progress_collection()
    res = await col.delete_one({"_id": progress_id})
    if res.deleted_count == 0:
        res = await col.delete_one({"userId": progress_id})
    return {"success": True, "deleted": progress_id}

