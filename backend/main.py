from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import pantry_items, dashboard, category

app = FastAPI(title="PantryPal API")
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://pantry-pal.srigana90.workers.dev"
]

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Register API routers
app.include_router(pantry_items.router)
app.include_router(dashboard.router)
app.include_router(category.router)

# @app.get("/")
# def home():
#     return {"message": "Welcome to PantryPal API"}
