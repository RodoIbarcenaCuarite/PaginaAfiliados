from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models import content as models
from app.schemas import content as schemas

router = APIRouter(tags=["content"])

@router.get("/comparisons/{slug}", response_model=schemas.Comparison)
def read_comparison(slug: str, db: Session = Depends(get_db)):
    comparison = db.query(models.Comparison).filter(models.Comparison.slug == slug).first()
    if comparison is None:
        raise HTTPException(status_code=404, detail="Comparison not found")
    return comparison

@router.get("/articles/{slug}", response_model=schemas.Article)
def read_article(slug: str, db: Session = Depends(get_db)):
    article = db.query(models.Article).filter(models.Article.slug == slug).first()
    if article is None:
        raise HTTPException(status_code=404, detail="Article not found")
    return article
