from datetime import datetime
from uuid import uuid4
from fastapi import HTTPException
from backend.app.database import get_projects_collection
from backend.app.schemas.project import ProjectCreateSchema, ProjectUpdateSchema

class ProjectService:
    @staticmethod
    async def create_project(data: ProjectCreateSchema):
        projects_col = get_projects_collection()
        project_id = f"proj_{uuid4().hex[:10]}"
        now = datetime.utcnow().isoformat()

        doc = {
            "_id": project_id,
            "id": project_id,
            "userId": data.userId,
            "projectTitle": data.projectTitle,
            "datasetName": data.datasetName,
            "projectDescription": data.projectDescription,
            "skillsUsed": data.skillsUsed,
            "completionDate": now
        }

        await projects_col.insert_one(doc)
        return ProjectService._format_project(doc)

    @staticmethod
    async def get_all_projects():
        projects_col = get_projects_collection()
        cursor = projects_col.find({}).sort("completionDate", -1)
        projects = await cursor.to_list(length=200)
        return [ProjectService._format_project(p) for p in projects]

    @staticmethod
    async def get_user_projects(user_id: str):

        projects_col = get_projects_collection()
        cursor = projects_col.find({"userId": user_id}).sort("completionDate", -1)
        projects = await cursor.to_list(length=100)
        return [ProjectService._format_project(p) for p in projects]

    @staticmethod
    async def get_project_by_id(project_id: str):
        projects_col = get_projects_collection()
        p = await projects_col.find_one({"_id": project_id}) or await projects_col.find_one({"id": project_id})
        if not p:
            raise HTTPException(status_code=404, detail=f"Project '{project_id}' not found")
        return ProjectService._format_project(p)

    @staticmethod
    async def update_project(project_id: str, data: ProjectUpdateSchema):
        projects_col = get_projects_collection()
        p = await projects_col.find_one({"_id": project_id}) or await projects_col.find_one({"id": project_id})
        if not p:
            raise HTTPException(status_code=404, detail=f"Project '{project_id}' not found")

        update_fields = {k: v for k, v in data.dict(exclude_unset=True).items() if v is not None}
        if update_fields:
            await projects_col.update_one({"_id": p["_id"]}, {"$set": update_fields})
            updated = await projects_col.find_one({"_id": p["_id"]})
            return ProjectService._format_project(updated)
        return ProjectService._format_project(p)

    @staticmethod
    async def delete_project(project_id: str):
        projects_col = get_projects_collection()
        p = await projects_col.find_one({"_id": project_id}) or await projects_col.find_one({"id": project_id})
        if not p:
            raise HTTPException(status_code=404, detail=f"Project '{project_id}' not found")
        await projects_col.delete_one({"_id": p["_id"]})
        return {"success": True, "deletedProjectId": project_id}

    @staticmethod
    def _format_project(doc: dict) -> dict:
        return {
            "id": doc.get("id") or str(doc.get("_id")),
            "userId": doc.get("userId", ""),
            "projectTitle": doc.get("projectTitle", ""),
            "datasetName": doc.get("datasetName", ""),
            "projectDescription": doc.get("projectDescription", ""),
            "skillsUsed": doc.get("skillsUsed", []),
            "completionDate": doc.get("completionDate", "")
        }
