from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class TrackClickRequest(BaseModel):
    product_id: int
    source_page: str
    country: Optional[str] = "Unknown"
    user_agent: Optional[str] = None
    referrer: Optional[str] = None
    ip_anonymized: Optional[str] = None

class AffiliateClick(TrackClickRequest):
    id: int
    timestamp: datetime
    class Config:
        from_attributes = True
