from fastapi import APIRouter, HTTPException
from backend.app.schemas.user import UserCreate, UserLogin, UserUpdate, UserResponse, TokenResponse
from backend.app.services.user_service import UserService

router = APIRouter(prefix="/api", tags=["Users & Auth"])

@router.post("/auth/register", response_model=UserResponse, status_code=201)
async def register_user(user_data: UserCreate):
    return await UserService.create_user(user_data)

@router.post("/auth/login", response_model=TokenResponse)
async def login_user(credentials: UserLogin):
    return await UserService.login_user(credentials.email, credentials.password)

@router.get("/users/{user_id}", response_model=UserResponse)
async def get_user(user_id: str):
    user = await UserService.get_user_by_id(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@router.put("/users/{user_id}", response_model=UserResponse)
async def update_user(user_id: str, update_data: UserUpdate):
    return await UserService.update_user(user_id, update_data)

@router.delete("/users/{user_id}")
async def delete_user(user_id: str):
    return await UserService.delete_user(user_id)

@router.get("/users/{user_id}/export")
async def export_user_data(user_id: str):
    return await UserService.export_user_data(user_id)

@router.get("/users/{user_id}/completed-lessons")
async def get_completed_lessons(user_id: str):
    return await UserService.get_completed_lessons(user_id)

@router.post("/users/{user_id}/completed-lessons")
async def add_completed_lesson(user_id: str, body: dict):
    lesson_id = body.get("lessonId", "")
    xp_award = body.get("xpAward", 30)
    return await UserService.add_completed_lesson(user_id, lesson_id, xp_award)

