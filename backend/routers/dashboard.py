from fastapi import APIRouter, Depends
import psycopg
from database import get_db
from schemas.dashboard import *

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("/summary", response_model=DashboardSummary)
def get_dashboard_summary(conn: psycopg.Connection = Depends(get_db)):
    print("-- get_dashboard_summary --")

    with conn.cursor() as cur:
        cur.execute(
            """
            SELECT
                COUNT(*) AS total_items,
                COUNT(*) FILTER (
                    WHERE expiry_date >= CURRENT_DATE
                      AND expiry_date <= CURRENT_DATE + INTERVAL '7 days'
                ) AS expiring_soon_items,
                COUNT(*) FILTER (
                    WHERE expiry_date < CURRENT_DATE
                ) AS expired_items
            FROM pantry_items;
            """
        )

        return cur.fetchone()
