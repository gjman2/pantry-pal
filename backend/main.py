from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import pantry_items, dashboard, category

app = FastAPI(title="PantryPal API")

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

# Register API routers
app.include_router(pantry_items.router)
app.include_router(dashboard.router)
app.include_router(category.router)

# @app.get("/")
# def home():
#     return {"message": "Welcome to PantryPal API"}
