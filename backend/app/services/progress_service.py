from datetime import datetime
from backend.app.database import (
    get_learning_progress_collection,
    get_users_collection,
    get_modules_collection
)
from backend.app.services.user_service import UserService

class ProgressService:
    @staticmethod
    async def get_user_learning_progress(user_id: str):
        progress_col = get_learning_progress_collection()
        users_col = get_users_collection()
        modules_col = get_modules_collection()

        user = await users_col.find_one({"_id": user_id}) or await users_col.find_one({"id": user_id})
        
        cursor = progress_col.find({"userId": user_id})
        progress_records = await cursor.to_list(length=100)
        records_map = {r.get("moduleId"): r for r in progress_records if r.get("moduleId")}

        modules_cursor = modules_col.find({}).sort("order", 1)
        all_modules = await modules_cursor.to_list(length=100)

        formatted_progress = []
        user_completed_lessons = user.get("completedLessons", []) if user else []

        module_study_time_sum = 0
        for r in progress_records:
            try:
                module_study_time_sum += int(r.get("studyTime", 0) or 0)
            except (ValueError, TypeError):
                pass

        user_study_time = 0
        if user:
            u_st = user.get("studyTime")
            if u_st is None:
                u_st = user.get("timeSpent", 0)
            try:
                user_study_time = int(u_st or 0)
            except (ValueError, TypeError):
                user_study_time = 0

        total_study_time = max(0, max(module_study_time_sum, user_study_time))

        for mod in all_modules:
            mod_id = mod.get("moduleId", str(mod.get("_id")))
            total_lessons = mod.get("totalLessons", 1) or 1
            
            existing = records_map.get(mod_id, {})
            completed_in_mod = existing.get("completedLessons", [])

            for cl in user_completed_lessons:
                if cl.startswith(mod_id) and cl not in completed_in_mod:
                    completed_in_mod.append(cl)

            pct = min(100.0, round((len(completed_in_mod) / float(total_lessons)) * 100, 1))
            status = "completed" if pct >= 100 else ("in_progress" if pct > 0 else "not_started")

            record = {
                "userId": user_id,
                "moduleId": mod_id,
                "completedLessons": completed_in_mod,
                "currentLesson": existing.get("currentLesson", f"{mod_id}_l1"),
                "completionPercentage": pct,
                "moduleStatus": status,
                "lastStudied": existing.get("lastStudied", datetime.utcnow().isoformat()),
                "studyTime": existing.get("studyTime", 0)
            }
            formatted_progress.append(record)

        return {
            "userId": user_id,
            "overallProgress": formatted_progress,
            "xp": int(user.get("xp", 0) or 0) if user else 0,
            "streak": int(user.get("streak", 0) or 0) if user else 0,
            "completedLessons": user_completed_lessons,
            "studyTime": total_study_time,
            "timeSpent": total_study_time
        }

    @staticmethod
    async def update_generic_progress(user_id: str, data: dict):
        users_col = get_users_collection()
        progress_col = get_learning_progress_collection()
        now = datetime.utcnow().isoformat()

        user = await users_col.find_one({"_id": user_id}) or await users_col.find_one({"id": user_id})
        if not user:
            # Create user if missing
            user = {
                "_id": user_id,
                "id": user_id,
                "name": "Learner",
                "email": f"{user_id}@learnpulse.edu",
                "joinedDate": now,
                "lastLogin": now,
                "xp": 0,
                "streak": 1,
                "studyTime": 0,
                "timeSpent": 0,
                "completedLessons": []
            }
            await users_col.insert_one(user)

        time_inc = data.get("timeSpentIncrement") or data.get("studyTimeIncrement") or data.get("time_spent_increment")
        if time_inc is not None:
            try:
                inc_val = max(0, int(time_inc))
            except (ValueError, TypeError):
                inc_val = 0

            if inc_val > 0:
                await users_col.update_one(
                    {"_id": user["_id"]},
                    {
                        "$inc": {"studyTime": inc_val, "timeSpent": inc_val},
                        "$set": {"lastActiveDate": now}
                    }
                )
                module_id = data.get("moduleId") or data.get("module_id") or "python_basics"
                await progress_col.update_one(
                    {"userId": user_id, "moduleId": module_id},
                    {
                        "$inc": {"studyTime": inc_val},
                        "$set": {"lastStudied": now}
                    },
                    upsert=True
                )

        lesson_id = data.get("lessonId") or data.get("lesson_id")
        module_id = data.get("moduleId") or data.get("module_id") or "python_basics"
        if lesson_id:
            xp_award = data.get("xpAward") or data.get("xp_award", 30)
            await ProgressService.update_lesson_completion(
                user_id=user_id,
                module_id=module_id,
                lesson_id=lesson_id,
                xp_award=xp_award,
                time_spent_increment=data.get("timeSpentIncrement", 5) if data.get("timeSpentIncrement") else 5
            )

        updated_user = await UserService.get_user_by_id(user_id)
        current_study_time = updated_user.get("studyTime", 0) if updated_user else 0

        return {
            "success": True,
            "userId": user_id,
            "studyTime": current_study_time,
            "timeSpent": current_study_time,
            "user": updated_user
        }

    @staticmethod
    async def update_lesson_completion(user_id: str, module_id: str, lesson_id: str, xp_award: int = 30, time_spent_increment: int = 5):
        progress_col = get_learning_progress_collection()
        users_col = get_users_collection()
        modules_col = get_modules_collection()

        now = datetime.utcnow().isoformat()

        progress_doc = await progress_col.find_one({"userId": user_id, "moduleId": module_id})
        if not progress_doc:
            progress_doc = {
                "userId": user_id,
                "moduleId": module_id,
                "completedLessons": [],
                "currentLesson": lesson_id,
                "completionPercentage": 0.0,
                "moduleStatus": "in_progress",
                "lastStudied": now,
                "studyTime": 0
            }

        completed = progress_doc.get("completedLessons", [])
        is_new = lesson_id not in completed
        if is_new:
            completed.append(lesson_id)

        mod = await modules_col.find_one({"moduleId": module_id})
        total_lessons = mod.get("totalLessons", 1) if mod else 1
        pct = min(100.0, round((len(completed) / float(total_lessons)) * 100, 1))
        mod_status = "completed" if pct >= 100 else "in_progress"

        update_fields = {
            "completedLessons": completed,
            "currentLesson": lesson_id,
            "completionPercentage": pct,
            "moduleStatus": mod_status,
            "lastStudied": now
        }

        await progress_col.update_one(
            {"userId": user_id, "moduleId": module_id},
            {
                "$set": update_fields,
                "$inc": {"studyTime": time_spent_increment}
            },
            upsert=True
        )

        user = await users_col.find_one({"_id": user_id}) or await users_col.find_one({"id": user_id})
        if user:
            u_completed = user.get("completedLessons", [])
            u_xp = user.get("xp", 0)
            if is_new:
                if lesson_id not in u_completed:
                    u_completed.append(lesson_id)
                u_xp += xp_award

            await users_col.update_one(
                {"_id": user["_id"]},
                {
                    "$set": {
                        "completedLessons": u_completed,
                        "xp": u_xp,
                        "lastActiveDate": now,
                        "lastLogin": now
                    },
                    "$inc": {
                        "studyTime": time_spent_increment,
                        "timeSpent": time_spent_increment
                    }
                }
            )

        updated_user = await UserService.get_user_by_id(user_id)

        return {
            "success": True,
            "userId": user_id,
            "moduleId": module_id,
            "lessonId": lesson_id,
            "completionPercentage": pct,
            "moduleStatus": mod_status,
            "newlyCompleted": is_new,
            "user": updated_user
        }

    @staticmethod
    async def update_study_time(user_id: str, module_id: str, seconds: int):
        progress_col = get_learning_progress_collection()
        users_col = get_users_collection()
        now = datetime.utcnow().isoformat()
        
        minutes = max(1, round(seconds / 60)) if seconds >= 60 else max(1, seconds)

        await progress_col.update_one(
            {"userId": user_id, "moduleId": module_id},
            {
                "$inc": {"studyTime": minutes},
                "$set": {"lastStudied": now}
            },
            upsert=True
        )

        user = await users_col.find_one({"_id": user_id}) or await users_col.find_one({"id": user_id})
        if user:
            await users_col.update_one(
                {"_id": user["_id"]},
                {
                    "$inc": {"studyTime": minutes, "timeSpent": minutes},
                    "$set": {"lastActiveDate": now}
                }
            )

        updated_user = await UserService.get_user_by_id(user_id)
        current_study_time = updated_user.get("studyTime", 0) if updated_user else 0

        return {
            "userId": user_id,
            "moduleId": module_id,
            "totalStudyTime": current_study_time,
            "studyTime": current_study_time,
            "timeSpent": current_study_time,
            "user": updated_user
        }
