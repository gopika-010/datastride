from fastapi import HTTPException
from backend.app.database import get_modules_collection
from backend.app.schemas.module import ModuleSchema

class ModuleService:
    @staticmethod
    async def get_all_modules():
        modules_col = get_modules_collection()
        cursor = modules_col.find({}).sort("order", 1)
        modules = await cursor.to_list(length=100)
        return [ModuleService._format_module(m) for m in modules]

    @staticmethod
    async def get_module_by_id(module_id: str):
        modules_col = get_modules_collection()
        mod = await modules_col.find_one({"moduleId": module_id}) or await modules_col.find_one({"_id": module_id})
        if not mod:
            raise HTTPException(status_code=404, detail=f"Module '{module_id}' not found")
        return ModuleService._format_module(mod)

    @staticmethod
    async def create_module(data: ModuleSchema):
        modules_col = get_modules_collection()
        existing = await modules_col.find_one({"moduleId": data.moduleId}) or await modules_col.find_one({"_id": data.moduleId})
        if existing:
            raise HTTPException(status_code=400, detail=f"Module '{data.moduleId}' already exists")

        doc = {
            "_id": data.moduleId,
            **data.dict()
        }
        await modules_col.insert_one(doc)
        return ModuleService._format_module(doc)

    @staticmethod
    async def update_module(module_id: str, data: dict):
        modules_col = get_modules_collection()
        mod = await modules_col.find_one({"moduleId": module_id}) or await modules_col.find_one({"_id": module_id})
        if not mod:
            raise HTTPException(status_code=404, detail=f"Module '{module_id}' not found")

        update_fields = {k: v for k, v in data.items() if v is not None}
        if update_fields:
            await modules_col.update_one({"_id": mod["_id"]}, {"$set": update_fields})
            updated = await modules_col.find_one({"_id": mod["_id"]})
            return ModuleService._format_module(updated)
        return ModuleService._format_module(mod)

    @staticmethod
    async def delete_module(module_id: str):
        modules_col = get_modules_collection()
        mod = await modules_col.find_one({"moduleId": module_id}) or await modules_col.find_one({"_id": module_id})
        if not mod:
            raise HTTPException(status_code=404, detail=f"Module '{module_id}' not found")

        await modules_col.delete_one({"_id": mod["_id"]})
        return {"success": True, "deletedModuleId": module_id}

    @staticmethod
    def _format_module(doc: dict) -> dict:

        return {
            "moduleId": doc.get("moduleId", str(doc.get("_id"))),
            "title": doc.get("title", ""),
            "description": doc.get("description", ""),
            "difficulty": doc.get("difficulty", "Beginner"),
            "estimatedDuration": doc.get("estimatedDuration", "20 min"),
            "order": doc.get("order", 1),
            "prerequisites": doc.get("prerequisites", []),
            "totalLessons": doc.get("totalLessons", 0)
        }
