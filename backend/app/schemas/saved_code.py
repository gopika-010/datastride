from pydantic import BaseModel
from typing import Optional

class SavedCodeCreateSchema(BaseModel):
    userId: str
    filename: str
    pythonCode: str

class SavedCodeUpdateSchema(BaseModel):
    filename: Optional[str] = None
    pythonCode: Optional[str] = None

class SavedCodeResponse(BaseModel):
    id: str
    userId: str
    filename: str
    pythonCode: str
    createdAt: str
    updatedAt: str
