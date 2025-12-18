from sqlalchemy import Column, Integer, String, Text, Float, JSON, DateTime, Date
from sqlalchemy.sql import func
from app.database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    slug = Column(String, unique=True, index=True)
    category = Column(String, index=True)
    subcategory = Column(String, nullable=True)
    description_short = Column(String)
    description_long = Column(Text)
    pros = Column(JSON) # Storing as JSON array
    cons = Column(JSON) # Storing as JSON array
    features = Column(JSON) # Storing as JSON object
    rating = Column(Float)
    affiliate_url = Column(String)
    program_name = Column(String)
    country_available = Column(String) # Could be JSON or comma-separated string
    risk_disclaimer = Column(String)
    
    # Phase 7: Rich Content Fields
    founded_year = Column(Integer, nullable=True)
    regulation = Column(String, nullable=True)
    best_for = Column(String, nullable=True)
    faqs = Column(JSON, nullable=True) # List of {question, answer}
    competitors = Column(JSON, nullable=True) # List of {name, slug}

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
