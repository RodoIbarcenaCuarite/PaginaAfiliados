from sqlalchemy import Column, Integer, String, Text, JSON, DateTime
from sqlalchemy.sql import func
from app.database import Base

class Comparison(Base):
    __tablename__ = "comparisons"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    slug = Column(String, unique=True, index=True)
    products_ids = Column(JSON) # Array of product IDs
    comparison_table = Column(JSON) # Detailed comparison data
    verdict = Column(Text)

class Article(Base):
    __tablename__ = "articles"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    slug = Column(String, unique=True, index=True)
    content = Column(Text)
    article_type = Column(String) # guide / review / comparison
    seo_title = Column(String)
    seo_description = Column(String)
    author = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
