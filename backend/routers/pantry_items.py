from fastapi import APIRouter, Depends, HTTPException, status
import psycopg
from database import get_db
from uuid import UUID
from schemas.pantry_item import *


router = APIRouter(prefix="/api/pantry-items", tags=["Pantry Items"])


@router.get("", response_model=list[PantryItemResponse])
def get_pantry_items(conn: psycopg.Connection = Depends(get_db)):
    print("-- get_pantry_items --")

    with conn.cursor() as cur:
        cur.execute("""
            SELECT
                pi.id,
                pi.item_name,
                pi.category_id,
                c.name AS category,
                c.code AS category_code,
                pi.quantity,
                pi.unit,
                pi.minimum_stock,
                pi.storage_location,
                pi.purchase_date,
                pi.expiry_date,
                pi.notes,
                pi.image_path
            FROM pantry_items pi
            INNER JOIN categories c
                ON c.id = pi.category_id
            ORDER BY pi.created_at DESC;
        """)

        return cur.fetchall()


@router.get("/{id}", response_model=PantryItemResponse)
def get_pantry_item(id: UUID, conn: psycopg.Connection = Depends(get_db)):
    print(f"-- get_pantry_item :{id} --")

    with conn.cursor() as cur:
        cur.execute("SELECT * FROM pantry_items WHERE id=%s;", (id,))
        item = cur.fetchone()

    if not item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Record not found")

    return item


@router.post("", response_model=PantryItemResponse, status_code=status.HTTP_201_CREATED)
def create_pantry_item(item: PantryItemInput,  conn: psycopg.Connection = Depends(get_db)):
    print("-- create_pantry_item --")

    item_name_strip = item.item_name.strip()
    unit_strip = item.unit.strip()
    notes = item.notes.strip() or None if item.notes else None

    with conn.cursor() as cur:

        cur.execute(
            """
            SELECT id
            FROM pantry_items
            WHERE LOWER(item_name) = LOWER(%s)
              AND LOWER(unit) = LOWER(%s)
              AND category_id = %s
              AND expiry_date = %s
              AND storage_location = %s;
            """,
            (
                item_name_strip,
                unit_strip,
                item.category_id,
                item.expiry_date,
                item.storage_location
            ),
        )

        existing_item = cur.fetchone()

        if existing_item:

            cur.execute(
                """
                UPDATE pantry_items
                SET quantity = quantity + %s,
                    minimum_stock = %s,
                    purchase_date = %s,
                    notes = COALESCE(%s, notes),
                    updated_at = NOW()
                WHERE id = %s
                RETURNING id;
                """,
                (
                    item.quantity,
                    item.minimum_stock,
                    item.purchase_date,
                    notes,
                    existing_item["id"],
                ),
            )

            saved_item = cur.fetchone()

        else:

            cur.execute(
                """
                INSERT INTO pantry_items (
                    item_name,
                    category_id,
                    quantity,
                    unit,
                    minimum_stock,
                    storage_location,
                    purchase_date,
                    expiry_date,
                    notes,
                    image_path
                )
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING id;
                """,
                (
                    item_name_strip,
                    item.category_id,
                    item.quantity,
                    unit_strip,
                    item.minimum_stock,
                    item.storage_location,
                    item.purchase_date,
                    item.expiry_date,
                    notes,
                    item.image_path,
                ),
            )

            saved_item = cur.fetchone()

        cur.execute(
            """
            SELECT
                pi.id,
                pi.item_name,
                pi.category_id,
                c.name AS category,
                c.code AS category_code,
                pi.quantity,
                pi.unit,
                pi.minimum_stock,
                pi.storage_location,
                pi.purchase_date,
                pi.expiry_date,
                pi.notes,
                pi.image_path
            FROM pantry_items pi
            INNER JOIN categories c
                ON c.id = pi.category_id
            WHERE pi.id = %s;
            """,
            (saved_item["id"],),
        )

        return cur.fetchone()


@router.put("/{id}", response_model=PantryItemResponse)
def update_pantry_item(id: UUID, item: PantryItemInput, conn: psycopg.Connection = Depends(get_db)):
    print(f"-- update_pantry_item :{id} --")

    item_name_strip = item.item_name.strip()
    unit_strip = item.unit.strip()
    notes_strip = item.notes.strip() if item.notes and item.notes.strip() else None

    with conn.cursor() as cur:

        cur.execute(
            """
            SELECT id
            FROM pantry_items
            WHERE id = %s;
            """,
            (id,)
        )

        current_item = cur.fetchone()

        if not current_item:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Record not found"
            )

        cur.execute(
            """
            SELECT id
            FROM pantry_items
            WHERE LOWER(item_name) = LOWER(%s)
              AND LOWER(unit) = LOWER(%s)
              AND category_id = %s
              AND expiry_date = %s
              AND storage_location = %s
              AND id != %s;
            """,
            (
                item_name_strip,
                unit_strip,
                item.category_id,
                item.expiry_date,
                item.storage_location,
                id
            ),
        )

        duplicate_item = cur.fetchone()

        if duplicate_item:
            cur.execute(
                """
                UPDATE pantry_items
                SET quantity = quantity + %s,
                    minimum_stock = %s,
                    purchase_date = %s,
                    notes = COALESCE(%s, notes),
                    image_path = COALESCE(%s, image_path),
                    updated_at = NOW()
                WHERE id = %s
                RETURNING id;
                """,
                (
                    item.quantity,
                    item.minimum_stock,
                    item.purchase_date,
                    notes_strip,
                    item.image_path,
                    duplicate_item["id"],
                ),
            )

            merged_item = cur.fetchone()

            cur.execute(
                """
                DELETE FROM pantry_items
                WHERE id = %s;
                """,
                (id,)
            )

            saved_item_id = merged_item["id"]

        else:
            cur.execute(
                """
                UPDATE pantry_items
                SET item_name = %s,
                    category_id = %s,
                    quantity = %s,
                    unit = %s,
                    minimum_stock = %s,
                    storage_location = %s,
                    purchase_date = %s,
                    expiry_date = %s,
                    notes = %s,
                    image_path = %s,
                    updated_at = NOW()
                WHERE id = %s
                RETURNING id;
                """,
                (
                    item_name_strip,
                    item.category_id,
                    item.quantity,
                    unit_strip,
                    item.minimum_stock,
                    item.storage_location,
                    item.purchase_date,
                    item.expiry_date,
                    notes_strip,
                    item.image_path,
                    id,
                ),
            )

            updated_item = cur.fetchone()
            saved_item_id = updated_item["id"]

        cur.execute(
            """
            SELECT
                pi.id,
                pi.item_name,
                pi.category_id,
                c.name AS category,
                c.code AS category_code,
                pi.quantity,
                pi.unit,
                pi.minimum_stock,
                pi.storage_location,
                pi.purchase_date,
                pi.expiry_date,
                pi.notes,
                pi.image_path
            FROM pantry_items pi
            INNER JOIN categories c
                ON c.id = pi.category_id
            WHERE pi.id = %s;
            """,
            (saved_item_id,)
        )

        return cur.fetchone()


@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_pantry_item(id: UUID, conn: psycopg.Connection = Depends(get_db)):
    print(f"-- delete_pantry_item :{id} --")

    with conn.cursor() as cur:
        cur.execute("DELETE FROM pantry_items WHERE id=%s RETURNING id;", (id,))
        deleted_item = cur.fetchone()

    if not deleted_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Record not found")

    return None
