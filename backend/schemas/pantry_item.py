from pydantic import BaseModel, Field
from datetime import date
from typing import Optional
from uuid import UUID


class PantryItemInput(BaseModel):
    item_name: str = Field(min_length=1, max_length=100)
    category_id: int
    quantity: float = Field(gt=0)
    unit: str
    minimum_stock: float = Field(default=2, ge=0)
    storage_location: str
    purchase_date: date
    expiry_date: date
    notes: Optional[str] = None
    image_path: Optional[str] = None


class PantryItemResponse(PantryItemInput):
    id: UUID
    category: str
    category_code: str
