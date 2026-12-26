from typing import List
from fastapi import APIRouter
from backend.app.schemas.module import ModuleSchema, ModuleResponse
from backend.app.services.module_service import ModuleService

router = APIRouter(prefix="/api/modules", tags=["Modules"])

@router.get("", response_model=List[ModuleResponse])
async def get_all_modules():
    return await ModuleService.get_all_modules()

@router.post("", response_model=ModuleResponse, status_code=201)
async def create_module(data: ModuleSchema):
    return await ModuleService.create_module(data)

@router.get("/{module_id}", response_model=ModuleResponse)
async def get_module_by_id(module_id: str):
    return await ModuleService.get_module_by_id(module_id)

@router.put("/{module_id}", response_model=ModuleResponse)
async def update_module(module_id: str, data: dict):
    return await ModuleService.update_module(module_id, data)

@router.delete("/{module_id}")
async def delete_module(module_id: str):
    return await ModuleService.delete_module(module_id)

