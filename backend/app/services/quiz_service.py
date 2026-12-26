from datetime import datetime
from uuid import uuid4
from backend.app.database import get_quizzes_collection, get_users_collection

class QuizService:
    @staticmethod
    async def submit_quiz(user_id: str, lesson_id: str, score: int, total_questions: int):
        quizzes_col = get_quizzes_collection()
        users_col = get_users_collection()

        now = datetime.utcnow().isoformat()
        quiz_id = f"quiz_{uuid4().hex[:10]}"

        doc = {
            "_id": quiz_id,
            "quizId": quiz_id,
            "userId": user_id,
            "lessonId": lesson_id,
            "score": score,
            "totalQuestions": total_questions,
            "percentage": round((score / float(total_questions or 1)) * 100, 1),
            "attemptedAt": now
        }

        await quizzes_col.insert_one(doc)

        user = await users_col.find_one({"_id": user_id}) or await users_col.find_one({"id": user_id})
        if user:
            bonus_xp = score * 10
            await users_col.update_one(
                {"_id": user["_id"]},
                {"$inc": {"xp": bonus_xp}}
            )

        return {
            "quizId": quiz_id,
            "userId": user_id,
            "lessonId": lesson_id,
            "score": score,
            "totalQuestions": total_questions,
            "percentage": doc["percentage"],
            "attemptedAt": now
        }

    @staticmethod
    async def get_user_quiz_scores(user_id: str):
        quizzes_col = get_quizzes_collection()
        cursor = quizzes_col.find({"userId": user_id}).sort("attemptedAt", -1)
        results = await cursor.to_list(length=100)
        return [QuizService._format_quiz(r) for r in results]

    @staticmethod
    async def get_all_quizzes():

        quizzes_col = get_quizzes_collection()
        cursor = quizzes_col.find({}).sort("attemptedAt", -1)
        results = await cursor.to_list(length=200)
        return [QuizService._format_quiz(r) for r in results]

    @staticmethod
    async def get_quiz_by_id(quiz_id: str):
        quizzes_col = get_quizzes_collection()
        r = await quizzes_col.find_one({"quizId": quiz_id}) or await quizzes_col.find_one({"_id": quiz_id})
        if not r:
            from fastapi import HTTPException
            raise HTTPException(status_code=404, detail=f"Quiz '{quiz_id}' not found")
        return QuizService._format_quiz(r)

    @staticmethod
    async def delete_quiz(quiz_id: str):
        quizzes_col = get_quizzes_collection()
        res = await quizzes_col.delete_one({"_id": quiz_id})
        if res.deleted_count == 0:
            res = await quizzes_col.delete_one({"quizId": quiz_id})
        return {"success": True, "deletedQuizId": quiz_id}

    @staticmethod
    def _format_quiz(r: dict) -> dict:
        return {
            "quizId": r.get("quizId", str(r.get("_id"))),
            "userId": r.get("userId", ""),
            "lessonId": r.get("lessonId", ""),
            "score": r.get("score", 0),
            "totalQuestions": r.get("totalQuestions", 0),
            "percentage": r.get("percentage", round((r.get("score", 0) / float(r.get("totalQuestions", 1) or 1)) * 100, 1)),
            "attemptedAt": r.get("attemptedAt", "")
        }

