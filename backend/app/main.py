from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routes import products, categories, content, analytics

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Affiliate Platform API")

# Configure CORS
origins = [
    "http://localhost:3000",
    "http://localhost:8000",
    "https://affiliatebrand.vercel.app",
    "https://pagina-afiliados.onrender.com",
    "https://paginaafiliados.onrender.com",
    "*" # Allow all for now to ensure MVP works seamlessly across previews
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(products.router)
app.include_router(categories.router)
app.include_router(content.router)
app.include_router(analytics.router)

@app.get("/")
def read_root():
    return {"message": "Affiliate Platform API is running"}
