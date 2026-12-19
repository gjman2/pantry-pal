from pydantic import BaseModel


class DashboardSummary(BaseModel):
    total_items: int
    expiring_soon_items: int
    expired_items: int
