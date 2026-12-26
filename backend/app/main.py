import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from backend.app.config import settings
from backend.app.database import connect_to_mongo, close_mongo_connection, get_database_status, db_instance
from backend.app.seed import seed_mongodb


from backend.app.routes import (
    user_routes,
    module_routes,
    lesson_routes,
    progress_routes,
    quiz_routes,
    practice_progress_routes,
    project_routes,
    saved_code_routes
)


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("learnpulse.main")

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting LearnPulse FastAPI backend...")
    await connect_to_mongo()
    try:
        await seed_mongodb()
    except Exception as e:
        logger.error(f"Error seeding MongoDB: {e}")
    yield
    logger.info("Shutting down LearnPulse FastAPI backend...")
    await close_mongo_connection()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version="1.0.0",
    description="LearnPulse FastAPI Backend with MongoDB integration",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def ensure_db_middleware(request: Request, call_next):
    if db_instance.db is None:
        await connect_to_mongo()
    return await call_next(request)


app.include_router(user_routes.router)
app.include_router(module_routes.router)
app.include_router(lesson_routes.router)
app.include_router(progress_routes.router)
app.include_router(quiz_routes.router)
app.include_router(practice_progress_routes.router)
app.include_router(project_routes.router)

app.include_router(saved_code_routes.router)

@app.get("/health")
async def health_check_root():
    db_status = await get_database_status()
    return {
        "status": "ok",
        "backend": "FastAPI",
        "database": "MongoDB",
        "app": settings.PROJECT_NAME,
        "mongodb_connected": db_status.get("mongodb_connected", False),
        "database_name": db_status.get("database_name", settings.DATABASE_NAME),
        "collections_found": db_status.get("collections_found", []),
        "connection_status": db_status.get("connection_status", "unknown")
    }

@app.get("/api/health")
async def health_check_api():
    return await health_check_root()

@app.get("/database/status")
async def database_status_root():
    return await get_database_status()

@app.get("/api/database/status")
async def database_status_api():
    return await get_database_status()

@app.get("/api/health/db")
async def health_check_db():
    db_status = await get_database_status()
    if not db_status.get("mongodb_connected", False):
        return {
            "database": "disconnected",
            "error": "MongoDB server is not reachable"
        }
    return {
        "database": "connected"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.app.main:app", host="0.0.0.0", port=8001, reload=True)
