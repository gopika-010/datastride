import logging
from motor.motor_asyncio import AsyncIOMotorClient
from backend.app.config import settings

logger = logging.getLogger("learnpulse.database")

class Database:
    client = None
    db = None
    is_mock = False

db_instance = Database()

REQUIRED_COLLECTIONS = [
    "users",
    "modules",
    "lessons",
    "learning_progress",
    "quizzes",
    "practice_progress",
    "projects",
    "saved_code"
]

async def connect_to_mongo():
    try:
        logger.info(f"Connecting to MongoDB at {settings.MONGODB_URL}...")
        client = AsyncIOMotorClient(settings.MONGODB_URL, serverSelectionTimeoutMS=200)
        # Verify connection
        await client.admin.command('ping')
        db_instance.client = client
        db_instance.db = client[settings.DATABASE_NAME]
        db_instance.is_mock = False
        logger.info(f"Successfully connected to live MongoDB server! Database: '{settings.DATABASE_NAME}'")
    except Exception as e:
        logger.info(f"No standalone MongoDB server running at {settings.MONGODB_URL}. Initializing async Motor in-memory storage (mongomock_motor)...")
        from mongomock_motor import AsyncMongoMockClient
        client = AsyncMongoMockClient()
        db_instance.client = client
        db_instance.db = client[settings.DATABASE_NAME]
        db_instance.is_mock = True
        logger.info(f"Using async mongomock_motor for MongoDB backend! Database: '{settings.DATABASE_NAME}'")

    await init_indexes_and_collections()
    try:
        from backend.app.seed import seed_mongodb
        await seed_mongodb()
    except Exception as e:
        logger.error(f"Error seeding database: {e}")


async def init_indexes_and_collections():
    if not db_instance.db:
        return
    try:
        existing_cols = await db_instance.db.list_collection_names()
        for col_name in REQUIRED_COLLECTIONS:
            if col_name not in existing_cols:
                await db_instance.db.create_collection(col_name)
                logger.info(f"Created missing MongoDB collection: '{col_name}'")

        # Create indexes
        users = get_users_collection()
        await users.create_index("email", unique=True)
        await users.create_index("id")

        modules = get_modules_collection()
        await modules.create_index("moduleId", unique=True)
        await modules.create_index("order")

        lessons = get_lessons_collection()
        await lessons.create_index("lessonId", unique=True)
        await lessons.create_index("moduleId")

        progress = get_learning_progress_collection()
        await progress.create_index([("userId", 1), ("moduleId", 1)], unique=True)

        quizzes = get_quizzes_collection()
        await quizzes.create_index("userId")
        await quizzes.create_index("quizId")

        practice = get_practice_progress_collection()
        await practice.create_index("userId")

        projects = get_projects_collection()
        await projects.create_index("userId")
        await projects.create_index("id")

        saved_code = get_saved_code_collection()
        await saved_code.create_index("userId")
        await saved_code.create_index("id")

        logger.info("MongoDB collections and indexes initialized successfully.")
    except Exception as e:
        logger.error(f"Error initializing indexes and collections: {e}")

async def get_database_status():
    if not db_instance.db:
        await connect_to_mongo()

    if not db_instance.db:
        return {
            "status": "error",
            "mongodb_connected": False,
            "database_name": settings.DATABASE_NAME,
            "collections_found": [],
            "connection_status": "disconnected"
        }

    try:
        cols = await db_instance.db.list_collection_names()
        return {
            "status": "ok",
            "mongodb_connected": True,
            "database_name": settings.DATABASE_NAME,
            "collections_found": cols,
            "connection_status": "mock" if db_instance.is_mock else "connected"
        }
    except Exception as e:
        return {
            "status": "error",
            "mongodb_connected": False,
            "database_name": settings.DATABASE_NAME,
            "collections_found": [],
            "connection_status": f"error: {str(e)}"
        }

async def close_mongo_connection():
    if db_instance.client:
        db_instance.client.close()
        logger.info("MongoDB connection closed.")

def get_database():
    return db_instance.db

# Collection helper getters
def get_users_collection():
    return db_instance.db["users"]

def get_modules_collection():
    return db_instance.db["modules"]

def get_lessons_collection():
    return db_instance.db["lessons"]

def get_learning_progress_collection():
    return db_instance.db["learning_progress"]

def get_quizzes_collection():
    return db_instance.db["quizzes"]

def get_practice_progress_collection():
    return db_instance.db["practice_progress"]

def get_projects_collection():
    return db_instance.db["projects"]

def get_saved_code_collection():
    return db_instance.db["saved_code"]

