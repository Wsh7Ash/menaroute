from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import routes, geocoding, optimization
from app.db.session import engine
from app.db.base import Base

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="MenaRoute API",
    description="Last-Mile Routing Engine for MENA Cities",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(routes.router, prefix="/api", tags=["routes"])
app.include_router(geocoding.router, prefix="/api", tags=["geocoding"])
app.include_router(optimization.router, prefix="/api", tags=["optimization"])

@app.get("/")
async def root():
    return {"message": "MenaRoute API - Last-Mile Routing Engine for MENA Cities"}
