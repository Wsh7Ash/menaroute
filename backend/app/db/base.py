from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class Route(Base):
    __tablename__ = "routes"
    
    id = Column(Integer, primary_key=True, index=True)
    start_location = Column(String)  # "lat,lng"
    end_location = Column(String)
    distance = Column(Float)
    duration = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)

class Delivery(Base):
    __tablename__ = "deliveries"
    
    id = Column(Integer, primary_key=True, index=True)
    address = Column(String)
    latitude = Column(Float)
    longitude = Column(Float)
    status = Column(String)  # pending, in_transit, delivered
    created_at = Column(DateTime, default=datetime.utcnow)
