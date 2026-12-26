from typing import List, Optional
from fastapi import APIRouter
from backend.app.schemas.saved_code import SavedCodeCreateSchema, SavedCodeUpdateSchema, SavedCodeResponse
from backend.app.services.saved_code_service import SavedCodeService

router = APIRouter(prefix="/api/saved-code", tags=["Saved Code"])

@router.get("", response_model=List[SavedCodeResponse])
async def get_saved_code_list(userId: Optional[str] = None):
    if userId:
        return await SavedCodeService.get_user_saved_code(userId)
    return await SavedCodeService.get_all_saved_code()

@router.post("", response_model=SavedCodeResponse, status_code=201)
async def save_code(data: SavedCodeCreateSchema):

    return await SavedCodeService.save_code(data)

@router.get("/user/{user_id}", response_model=List[SavedCodeResponse])
async def get_user_saved_code(user_id: str):
    return await SavedCodeService.get_user_saved_code(user_id)

@router.get("/{code_id}", response_model=SavedCodeResponse)
async def get_saved_code_by_id(code_id: str):
    return await SavedCodeService.get_saved_code_by_id(code_id)

@router.put("/{code_id}", response_model=SavedCodeResponse)
async def update_saved_code(code_id: str, data: SavedCodeUpdateSchema):
    return await SavedCodeService.update_saved_code(code_id, data)

@router.delete("/{code_id}")
async def delete_saved_code(code_id: str):
    return await SavedCodeService.delete_saved_code(code_id)
