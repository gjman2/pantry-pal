from fastapi import APIRouter, Depends, HTTPException, status
import psycopg
from database import get_db
from uuid import UUID
from schemas.pantry_item import *


router = APIRouter(prefix="/api/pantry-items", tags=["Pantry Items"])


@router.get("", response_model=list[PantryItemResponse])
def get_pantry_items(conn: psycopg.Connection = Depends(get_db)):
    with conn.cursor() as cur:
        cur.execute(
            "SELECT * FROM pantry_items ORDER BY expiry_date ASC, item_name ASC;")

        return cur.fetchall()


@router.get("/{id}", response_model=PantryItemResponse)
def get_pantry_item(id: UUID, conn: psycopg.Connection = Depends(get_db)):
    with conn.cursor() as cur:
        cur.execute("SELECT * FROM pantry_items WHERE id=%s;", (id,))
        item = cur.fetchone()

    if not item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Record not found")

    return item


@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_pantry_item(id: UUID, conn: psycopg.Connection = Depends(get_db)):
    with conn.cursor() as cur:
        cur.execute("DELETE FROM pantry_items WHERE id=%s RETURNING id;", (id,))
        deleted_item = cur.fetchone()

    if not deleted_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Record not found")

    return None
