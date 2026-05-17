from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter()

class RouteRequest(BaseModel):
    start_location: List[float]
    end_location: List[float]
    waypoints: Optional[List[List[float]]] = None

class RouteResponse(BaseModel):
    route: List[List[float]]
    distance: float
    duration: float
    instructions: List[str]

@router.post("/routes/calculate", response_model=RouteResponse)
async def calculate_route(request: RouteRequest):
    # In production, this would use OSRM
    route = [request.start_location, request.end_location]
    if request.waypoints:
        route = [request.start_location] + request.waypoints + [request.end_location]
    
    return RouteResponse(
        route=route,
        distance=5.2,
        duration=18,
        instructions=["Head north on Main Street", "Turn right at the roundabout"]
    )
