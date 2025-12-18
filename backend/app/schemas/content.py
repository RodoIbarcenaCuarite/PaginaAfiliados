from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from datetime import datetime

class ComparisonBase(BaseModel):
    title: str
    slug: str
    products_ids: List[int]
    comparison_table: Dict[str, Any]
    verdict: str

class Comparison(ComparisonBase):
    id: int
    class Config:
        from_attributes = True

class ArticleBase(BaseModel):
    title: str
    slug: str
    content: str
    article_type: str
    seo_title: str
    seo_description: str
    author: str

class Article(ArticleBase):
    id: int
    created_at: Optional[datetime]
    class Config:
        from_attributes = True
