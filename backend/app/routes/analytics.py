from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import analytics as analytics_models
from app.models import products as product_models
from app.schemas import analytics as schemas

router = APIRouter(tags=["analytics"])

def log_click_task(db: Session, click_data: schemas.TrackClickRequest):
    db_click = analytics_models.AffiliateClick(**click_data.dict())
    db.add(db_click)
    db.commit()

@router.post("/log-visit")
def track_click(
    click_data: schemas.TrackClickRequest, 
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    # Verify product exists to get the URL
    product = db.query(product_models.Product).filter(product_models.Product.id == click_data.product_id).first()
    if not product:
         raise HTTPException(status_code=404, detail="Product not found")
    
    # Log click in background to not block response
    # We need a new session or careful handling for background tasks if passing db, 
    # but here we can just do it synchronously for simplicity in MVP or use a separate dependency.
    # For MVP safety, let's just do it sync with explicit new model creation from pydantic v2 dump if needed, or just dict.
    # Using model_dump() for Pydantic v2 if available, or dict()
    
    try:
        data = click_data.model_dump()
    except AttributeError:
        data = click_data.dict()

    db_click = analytics_models.AffiliateClick(**data)
    db.add(db_click)
    db.commit()
    
    return {"target_url": product.affiliate_url}
