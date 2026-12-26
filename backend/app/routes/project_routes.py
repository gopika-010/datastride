from typing import List, Optional
from fastapi import APIRouter
from backend.app.schemas.project import ProjectCreateSchema, ProjectUpdateSchema, ProjectResponse
from backend.app.services.project_service import ProjectService

router = APIRouter(prefix="/api", tags=["Projects & Portfolios"])

@router.get("/projects", response_model=List[ProjectResponse])
@router.get("/portfolios", response_model=List[ProjectResponse])
@router.get("/portfolios/list", response_model=List[ProjectResponse])
async def get_all_projects(userId: Optional[str] = None):
    if userId:
        return await ProjectService.get_user_projects(userId)
    return await ProjectService.get_all_projects()

@router.post("/projects", response_model=ProjectResponse, status_code=201)
@router.post("/portfolios", response_model=ProjectResponse, status_code=201)
async def create_project(data: ProjectCreateSchema):
    return await ProjectService.create_project(data)

@router.get("/projects/user/{user_id}", response_model=List[ProjectResponse])
async def get_user_projects(user_id: str):
    return await ProjectService.get_user_projects(user_id)

@router.get("/projects/{project_id}", response_model=ProjectResponse)
@router.get("/portfolios/{project_id}", response_model=ProjectResponse)
async def get_project_by_id(project_id: str):
    return await ProjectService.get_project_by_id(project_id)

@router.put("/projects/{project_id}", response_model=ProjectResponse)
@router.put("/portfolios/{project_id}", response_model=ProjectResponse)
async def update_project(project_id: str, data: ProjectUpdateSchema):
    return await ProjectService.update_project(project_id, data)

@router.delete("/projects/{project_id}")
@router.delete("/portfolios/{project_id}")
async def delete_project(project_id: str):
    return await ProjectService.delete_project(project_id)

