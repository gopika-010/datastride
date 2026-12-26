from datetime import datetime
from uuid import uuid4
from fastapi import HTTPException
from backend.app.database import get_saved_code_collection
from backend.app.schemas.saved_code import SavedCodeCreateSchema, SavedCodeUpdateSchema

class SavedCodeService:
    @staticmethod
    async def save_code(data: SavedCodeCreateSchema):
        code_col = get_saved_code_collection()
        code_id = f"code_{uuid4().hex[:10]}"
        now = datetime.utcnow().isoformat()

        doc = {
            "_id": code_id,
            "id": code_id,
            "userId": data.userId,
            "filename": data.filename,
            "pythonCode": data.pythonCode,
            "createdAt": now,
            "updatedAt": now
        }

        await code_col.insert_one(doc)
        return SavedCodeService._format_saved_code(doc)

    @staticmethod
    async def get_all_saved_code():
        code_col = get_saved_code_collection()
        cursor = code_col.find({}).sort("updatedAt", -1)
        files = await cursor.to_list(length=200)
        return [SavedCodeService._format_saved_code(f) for f in files]

    @staticmethod
    async def get_user_saved_code(user_id: str):

        code_col = get_saved_code_collection()
        cursor = code_col.find({"userId": user_id}).sort("updatedAt", -1)
        files = await cursor.to_list(length=100)
        return [SavedCodeService._format_saved_code(f) for f in files]

    @staticmethod
    async def get_saved_code_by_id(code_id: str):
        code_col = get_saved_code_collection()
        doc = await code_col.find_one({"_id": code_id}) or await code_col.find_one({"id": code_id})
        if not doc:
            raise HTTPException(status_code=404, detail=f"Saved code '{code_id}' not found")
        return SavedCodeService._format_saved_code(doc)

    @staticmethod
    async def update_saved_code(code_id: str, data: SavedCodeUpdateSchema):
        code_col = get_saved_code_collection()
        doc = await code_col.find_one({"_id": code_id}) or await code_col.find_one({"id": code_id})
        if not doc:
            raise HTTPException(status_code=404, detail=f"Saved code '{code_id}' not found")

        update_fields = {k: v for k, v in data.dict(exclude_unset=True).items() if v is not None}
        update_fields["updatedAt"] = datetime.utcnow().isoformat()

        await code_col.update_one({"_id": doc["_id"]}, {"$set": update_fields})
        updated = await code_col.find_one({"_id": doc["_id"]})
        return SavedCodeService._format_saved_code(updated)

    @staticmethod
    async def delete_saved_code(code_id: str):
        code_col = get_saved_code_collection()
        doc = await code_col.find_one({"_id": code_id}) or await code_col.find_one({"id": code_id})
        if not doc:
            raise HTTPException(status_code=404, detail=f"Saved code '{code_id}' not found")
        await code_col.delete_one({"_id": doc["_id"]})
        return {"success": True, "deletedCodeId": code_id}

    @staticmethod
    def _format_saved_code(doc: dict) -> dict:
        return {
            "id": doc.get("id") or str(doc.get("_id")),
            "userId": doc.get("userId", ""),
            "filename": doc.get("filename", ""),
            "pythonCode": doc.get("pythonCode", ""),
            "createdAt": doc.get("createdAt", ""),
            "updatedAt": doc.get("updatedAt", "")
        }
