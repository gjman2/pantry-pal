from fastapi import APIRouter, Depends
import psycopg
from database import get_db
from schemas.category import *

router = APIRouter(prefix="/api/categories", tags=["Categories"])


@router.get("", response_model=list[CategoryResponse])
def get_categories(conn: psycopg.Connection = Depends(get_db)):
    print("-- get_categories --")

    with conn.cursor() as cur:
        cur.execute("SELECT id, name, code FROM categories ORDER BY name ASC;")

        return cur.fetchall()
