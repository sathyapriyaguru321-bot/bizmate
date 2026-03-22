from fastapi import APIRouter, HTTPException, Header
from pydantic import BaseModel
from typing import Optional
from datetime import date
from supabase_client import supabase

router = APIRouter(prefix="/api", tags=["Finance"])


class TransactionCreate(BaseModel):
    amount: float
    category: str
    note: Optional[str] = ""
    date: Optional[str] = None  # ISO date string


class TransactionUpdate(BaseModel):
    amount: Optional[float] = None
    category: Optional[str] = None
    note: Optional[str] = None
    date: Optional[str] = None


def get_user_id(authorization: str) -> str:
    """Extract user from Supabase JWT."""
    try:
        token = authorization.replace("Bearer ", "")
        user = supabase.auth.get_user(token)
        return user.user.id
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid or expired token.")


# ---- INCOME ----

@router.get("/income")
async def get_income(authorization: str = Header(...)):
    user_id = get_user_id(authorization)
    try:
        response = supabase.table("income").select("*").eq("user_id", user_id).order("date", desc=True).execute()
        return {"data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/income")
async def create_income(item: TransactionCreate, authorization: str = Header(...)):
    user_id = get_user_id(authorization)
    try:
        data = {
            "user_id": user_id,
            "amount": item.amount,
            "category": item.category,
            "note": item.note,
            "date": item.date or str(date.today()),
        }
        response = supabase.table("income").insert(data).execute()
        return {"message": "Income added.", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/income/{record_id}")
async def update_income(record_id: str, item: TransactionUpdate, authorization: str = Header(...)):
    user_id = get_user_id(authorization)
    try:
        update_data = {k: v for k, v in item.dict().items() if v is not None}
        response = (
            supabase.table("income")
            .update(update_data)
            .eq("id", record_id)
            .eq("user_id", user_id)
            .execute()
        )
        return {"message": "Income updated.", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/income/{record_id}")
async def delete_income(record_id: str, authorization: str = Header(...)):
    user_id = get_user_id(authorization)
    try:
        supabase.table("income").delete().eq("id", record_id).eq("user_id", user_id).execute()
        return {"message": "Income deleted."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ---- EXPENSES ----

@router.get("/expenses")
async def get_expenses(authorization: str = Header(...)):
    user_id = get_user_id(authorization)
    try:
        response = supabase.table("expenses").select("*").eq("user_id", user_id).order("date", desc=True).execute()
        return {"data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/expenses")
async def create_expense(item: TransactionCreate, authorization: str = Header(...)):
    user_id = get_user_id(authorization)
    try:
        data = {
            "user_id": user_id,
            "amount": item.amount,
            "category": item.category,
            "note": item.note,
            "date": item.date or str(date.today()),
        }
        response = supabase.table("expenses").insert(data).execute()
        return {"message": "Expense added.", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/expenses/{record_id}")
async def update_expense(record_id: str, item: TransactionUpdate, authorization: str = Header(...)):
    user_id = get_user_id(authorization)
    try:
        update_data = {k: v for k, v in item.dict().items() if v is not None}
        response = (
            supabase.table("expenses")
            .update(update_data)
            .eq("id", record_id)
            .eq("user_id", user_id)
            .execute()
        )
        return {"message": "Expense updated.", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/expenses/{record_id}")
async def delete_expense(record_id: str, authorization: str = Header(...)):
    user_id = get_user_id(authorization)
    try:
        supabase.table("expenses").delete().eq("id", record_id).eq("user_id", user_id).execute()
        return {"message": "Expense deleted."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
