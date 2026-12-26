from pydantic import BaseModel
from typing import List, Optional

class ProjectCreateSchema(BaseModel):
    userId: str
    projectTitle: str
    datasetName: str
    projectDescription: str
    skillsUsed: List[str] = []

class ProjectUpdateSchema(BaseModel):
    projectTitle: Optional[str] = None
    datasetName: Optional[str] = None
    projectDescription: Optional[str] = None
    skillsUsed: Optional[List[str]] = None

class ProjectResponse(BaseModel):
    id: str
    userId: str
    projectTitle: str
    datasetName: str
    projectDescription: str
    skillsUsed: List[str] = []
    completionDate: str
