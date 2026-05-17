from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://user:password@localhost/menaroute"
    REDIS_URL: str = "redis://localhost:6379"
    OSRM_URL: str = "http://localhost:5000"
    
    class Config:
        env_file = ".env"

settings = Settings()
