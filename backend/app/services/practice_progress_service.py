from datetime import datetime
from uuid import uuid4
from fastapi import HTTPException
from backend.app.database import get_practice_progress_collection

class PracticeProgressService:
    @staticmethod
    async def get_user_practice_progress(user_id: str):
        col = get_practice_progress_collection()
        cursor = col.find({"userId": user_id}).sort("updatedAt", -1)
        records = await cursor.to_list(length=100)
        return [PracticeProgressService._format_record(r) for r in records]

    @staticmethod
    async def get_all_practice_progress():
        col = get_practice_progress_collection()
        cursor = col.find({}).sort("updatedAt", -1)
        records = await cursor.to_list(length=200)
        return [PracticeProgressService._format_record(r) for r in records]

    @staticmethod
    async def save_practice_progress(user_id: str, topic: str, challenges: int = 1, accuracy: float = 100.0, xp: int = 20):
        col = get_practice_progress_collection()
        now = datetime.utcnow().isoformat()

        existing = await col.find_one({"userId": user_id, "topic": topic})
        if existing:
            new_challenges = existing.get("completedChallenges", 0) + challenges
            new_xp = existing.get("xpEarned", 0) + xp
            old_acc = existing.get("accuracy", 100.0)
            new_acc = round((old_acc + accuracy) / 2.0, 1)

            await col.update_one(
                {"_id": existing["_id"]},
                {"$set": {
                    "completedChallenges": new_challenges,
                    "accuracy": new_acc,
                    "xpEarned": new_xp,
                    "updatedAt": now
                }}
            )
            updated = await col.find_one({"_id": existing["_id"]})
            return PracticeProgressService._format_record(updated)
        else:
            rec_id = f"prac_{uuid4().hex[:10]}"
            doc = {
                "_id": rec_id,
                "id": rec_id,
                "userId": user_id,
                "topic": topic,
                "completedChallenges": challenges,
                "accuracy": accuracy,
                "xpEarned": xp,
                "updatedAt": now
            }
            await col.insert_one(doc)
            return PracticeProgressService._format_record(doc)

    @staticmethod
    async def delete_practice_progress(record_id: str):
        col = get_practice_progress_collection()
        res = await col.delete_one({"_id": record_id})
        if res.deleted_count == 0:
            res = await col.delete_one({"id": record_id})
        return {"success": True, "deleted": record_id}

    @staticmethod
    def _format_record(r: dict) -> dict:
        return {
            "id": str(r.get("id") or r.get("_id")),
            "userId": r.get("userId", ""),
            "topic": r.get("topic", "General"),
            "completedChallenges": r.get("completedChallenges", 0),
            "accuracy": r.get("accuracy", 100.0),
            "xpEarned": r.get("xpEarned", 0),
            "updatedAt": r.get("updatedAt", datetime.utcnow().isoformat())
        }
