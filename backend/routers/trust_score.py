from fastapi import APIRouter, HTTPException, Header
from supabase_client import supabase

router = APIRouter(prefix="/api", tags=["Trust Score"])


def get_user_id(authorization: str) -> str:
    """Extract user from Supabase JWT."""
    try:
        token = authorization.replace("Bearer ", "")
        user = supabase.auth.get_user(token)
        return user.user.id
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid or expired token.")


@router.get("/trust-score")
async def get_trust_score(authorization: str = Header(...)):
    """
    Compute a trust score (0-100) based on the user's financial activity.
    
    Scoring criteria (simplified):
      - Has income records:      +20
      - Has expense records:     +10
      - Income > Expenses:       +25
      - Consistency (30+ records): +20
      - Positive cash flow ratio:  up to +25
    """
    user_id = get_user_id(authorization)
    
    try:
        income_res = supabase.table("income").select("amount").eq("user_id", user_id).execute()
        expense_res = supabase.table("expenses").select("amount").eq("user_id", user_id).execute()
        
        income_data = income_res.data or []
        expense_data = expense_res.data or []
        
        total_income = sum(item["amount"] for item in income_data)
        total_expenses = sum(item["amount"] for item in expense_data)
        total_records = len(income_data) + len(expense_data)
        
        score = 0
        breakdown = {}
        
        # Has income records
        if income_data:
            score += 20
            breakdown["has_income"] = 20
        
        # Has expense records
        if expense_data:
            score += 10
            breakdown["has_expenses"] = 10
        
        # Income exceeds expenses
        if total_income > total_expenses and total_income > 0:
            score += 25
            breakdown["income_exceeds_expenses"] = 25
        
        # Data consistency (more records = more trust)
        consistency_score = min(20, int(total_records * 0.66))
        score += consistency_score
        breakdown["consistency"] = consistency_score
        
        # Cash flow ratio
        if total_income > 0:
            ratio = (total_income - total_expenses) / total_income
            ratio_score = max(0, min(25, int(ratio * 25)))
            score += ratio_score
            breakdown["cash_flow_ratio"] = ratio_score
        
        return {
            "trust_score": min(100, score),
            "total_income": total_income,
            "total_expenses": total_expenses,
            "total_records": total_records,
            "breakdown": breakdown,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
