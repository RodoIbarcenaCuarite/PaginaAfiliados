from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func
from app.database import Base

class AffiliateClick(Base):
    __tablename__ = "affiliate_clicks"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id")) # Assuming direct relation, can be loose too
    source_page = Column(String)
    country = Column(String)
    user_agent = Column(String, nullable=True)
    referrer = Column(String, nullable=True)
    ip_anonymized = Column(String, nullable=True)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
