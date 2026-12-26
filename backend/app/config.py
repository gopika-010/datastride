import os

class Settings:
    PROJECT_NAME: str = "LearnPulse API"
    MONGODB_URL: str = os.getenv("MONGODB_URL", "mongodb://127.0.0.1:27017")
    DATABASE_NAME: str = os.getenv("DATABASE_NAME", "learnpulse")
    JWT_SECRET: str = os.getenv("JWT_SECRET", "learnpulse_super_secret_jwt_key_2026")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 days

settings = Settings()
