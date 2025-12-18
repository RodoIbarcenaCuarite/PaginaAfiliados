from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class ProductBase(BaseModel):
    name: str
    slug: str
    category: str
    subcategory: Optional[str] = None
    description_short: str
    description_long: str
    pros: List[str]
    cons: List[str]
    features: Dict[str, Any]
    rating: float
    affiliate_url: str
    program_name: str
    country_available: str
    risk_disclaimer: str
    
    # Phase 7: Rich Content
    founded_year: Optional[int] = None
    regulation: Optional[str] = None
    best_for: Optional[str] = None
    faqs: Optional[List[Dict[str, str]]] = None
    competitors: Optional[List[Dict[str, str]]] = None

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int
    created_at: Optional[datetime]
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True
