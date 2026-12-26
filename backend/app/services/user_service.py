from datetime import datetime
from uuid import uuid4
from fastapi import HTTPException
from backend.app.database import get_users_collection
from backend.app.schemas.user import UserCreate, UserUpdate
from backend.app.auth import hash_password, verify_password, create_access_token

class UserService:
    @staticmethod
    async def get_user_by_id(user_id: str):
        users = get_users_collection()
        user = await users.find_one({"_id": user_id}) or await users.find_one({"id": user_id})
        if not user:
            return None
        return UserService._format_user(user)

    @staticmethod
    async def get_user_by_email(email: str):
        users = get_users_collection()
        user = await users.find_one({"email": email.lower()})
        if not user:
            return None
        return UserService._format_user(user)

    @staticmethod
    async def create_user(user_data: UserCreate):
        users = get_users_collection()
        existing = await users.find_one({"email": user_data.email.lower()})
        if existing:
            raise HTTPException(status_code=400, detail="Email already registered")

        user_id = f"user_{uuid4().hex[:10]}"
        now = datetime.utcnow().isoformat()
        
        doc = {
            "_id": user_id,
            "id": user_id,
            "name": user_data.name,
            "email": user_data.email.lower(),
            "passwordHash": hash_password(user_data.password),
            "profilePhoto": user_data.profilePhoto or "",
            "joinedDate": now,
            "lastLogin": now,
            "accountStatus": "active",
            "xp": 0,
            "streak": 0,
            "quizCompleted": False,
            "achievements": [],
            "completedLessons": [],
            "completedModules": []
        }
        await users.insert_one(doc)
        return UserService._format_user(doc)

    @staticmethod
    async def login_user(email: str, password: str):
        users = get_users_collection()
        user = await users.find_one({"email": email.lower()})
        if not user:
            raise HTTPException(status_code=401, detail="Invalid email or password")

        if not verify_password(password, user.get("passwordHash", "")):
            raise HTTPException(status_code=401, detail="Invalid email or password")

        now = datetime.utcnow().isoformat()
        await users.update_one({"_id": user["_id"]}, {"$set": {"lastLogin": now}})
        user["lastLogin"] = now

        token = create_access_token({"sub": user["_id"], "email": user["email"]})
        return {
            "access_token": token,
            "token_type": "bearer",
            "user": UserService._format_user(user)
        }

    @staticmethod
    async def update_user(user_id: str, update_data: UserUpdate):
        users = get_users_collection()
        user = await users.find_one({"_id": user_id}) or await users.find_one({"id": user_id})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        update_dict = {k: v for k, v in update_data.dict(exclude_unset=True).items() if v is not None}
        if update_dict:
            await users.update_one({"_id": user["_id"]}, {"$set": update_dict})
            updated = await users.find_one({"_id": user["_id"]})
            return UserService._format_user(updated)
        return UserService._format_user(user)

    @staticmethod
    async def delete_user(user_id: str):
        users = get_users_collection()
        user = await users.find_one({"_id": user_id}) or await users.find_one({"id": user_id})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        u_id = user["_id"]
        await users.delete_one({"_id": u_id})

        # Clean up user specific data across collections
        from backend.app.database import (
            get_learning_progress_collection,
            get_quizzes_collection,
            get_practice_progress_collection,
            get_projects_collection,
            get_saved_code_collection
        )
        await get_learning_progress_collection().delete_many({"userId": user_id})
        await get_quizzes_collection().delete_many({"userId": user_id})
        await get_practice_progress_collection().delete_many({"userId": user_id})
        await get_projects_collection().delete_many({"userId": user_id})
        await get_saved_code_collection().delete_many({"userId": user_id})

        return {"success": True, "message": f"User {user_id} and associated data deleted"}

    @staticmethod
    async def export_user_data(user_id: str):
        user = await UserService.get_user_by_id(user_id)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        from backend.app.services.progress_service import ProgressService
        from backend.app.services.quiz_service import QuizService
        from backend.app.services.project_service import ProjectService
        from backend.app.services.saved_code_service import SavedCodeService

        progress = await ProgressService.get_user_learning_progress(user_id)
        quizzes = await QuizService.get_user_quiz_scores(user_id)
        projects = await ProjectService.get_user_projects(user_id)
        saved_code = await SavedCodeService.get_user_saved_code(user_id)

        return {
            "user": user,
            "learningProgress": progress,
            "quizzes": quizzes,
            "projects": projects,
            "savedCode": saved_code,
            "exportDate": datetime.utcnow().isoformat()
        }

    @staticmethod
    async def get_completed_lessons(user_id: str):
        users = get_users_collection()
        user = await users.find_one({"_id": user_id}) or await users.find_one({"id": user_id})
        if not user:
            return []
        return user.get("completedLessons", [])

    @staticmethod
    async def add_completed_lesson(user_id: str, lesson_id: str, xp_award: int = 30):
        users = get_users_collection()
        user = await users.find_one({"_id": user_id}) or await users.find_one({"id": user_id})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        completed = user.get("completedLessons", [])
        is_new = lesson_id not in completed
        if is_new:
            completed.append(lesson_id)

        xp = user.get("xp", 0) + (xp_award if is_new else 0)
        now = datetime.utcnow().isoformat()

        await users.update_one(
            {"_id": user["_id"]},
            {"$set": {
                "completedLessons": completed,
                "xp": xp,
                "lastActiveDate": now
            }}
        )

        return {
            "success": True,
            "userId": user_id,
            "completedLessons": completed,
            "xp": xp
        }

    @staticmethod
    def _format_user(doc: dict) -> dict:
        raw_study_time = doc.get("studyTime")
        if raw_study_time is None:
            raw_study_time = doc.get("timeSpent", 0)
        try:
            val = int(raw_study_time)
            study_time_val = max(0, val)
        except (ValueError, TypeError):
            study_time_val = 0

        return {
            "id": str(doc.get("id") or doc.get("_id")),
            "name": doc.get("name", ""),
            "email": doc.get("email", ""),
            "profilePhoto": doc.get("profilePhoto"),
            "joinedDate": doc.get("joinedDate"),
            "lastLogin": doc.get("lastLogin"),
            "accountStatus": doc.get("accountStatus", "active"),
            "xp": int(doc.get("xp", 0) or 0),
            "streak": int(doc.get("streak", 0) or 0),
            "studyTime": study_time_val,
            "timeSpent": study_time_val,
            "quizCompleted": doc.get("quizCompleted", False),
            "achievements": doc.get("achievements", [])
        }

