from pydantic import BaseModel
from typing import Optional
from datetime import date

class Transaction(BaseModel):
    id: str
    date: date
    description: str
    amount: float
    type: str # "CREDIT" or "DEBIT"
    category: Optional[str] = None
    gst_matched: Optional[bool] = None
    gst_amount: Optional[float] = None
    confidence_score: Optional[float] = None
