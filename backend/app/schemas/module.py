from pydantic import BaseModel
from typing import List

class ModuleSchema(BaseModel):
    moduleId: str
    title: str
    description: str
    difficulty: str
    estimatedDuration: str
    order: int
    prerequisites: List[str] = []
    totalLessons: int

class ModuleResponse(ModuleSchema):
    pass
