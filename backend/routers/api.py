from fastapi import APIRouter, UploadFile, File
from models.transaction import Transaction
from agents.bank_parser import BankParser
from agents.categorizer import CategorizerAgent
from agents.gst_matcher import GSTMatcher
import shutil
import os
from tempfile import NamedTemporaryFile

router = APIRouter()

# Mock GSTR-2B data for MVP
MOCK_GSTR_DATA = [
    {"vendor": "AWS", "amount": 100.0, "gst": 18.0},
    {"vendor": "Adobe", "amount": 50.0, "gst": 9.0},
    {"vendor": "Flight", "amount": 500.0, "gst": 25.0},
]

@router.post("/process-bank-statement", response_model=list[Transaction])
async def process_bank_statement(file: UploadFile = File(...)):
    """
    Receives a bank statement CSV, parses it, categorizes it, and runs GST reconciliation.
    """
    # Save uploaded file to a temporary file
    with NamedTemporaryFile(delete=False, suffix=".csv") as temp_file:
        shutil.copyfileobj(file.file, temp_file)
        temp_path = temp_file.name

    try:
        # 1. Parse CSV
        transactions = BankParser.parse_csv(temp_path)
        
        # 2. Categorize
        transactions = CategorizerAgent.process_transactions(transactions)
        
        # 3. GST Reconciliation
        transactions = GSTMatcher.reconcile(transactions, MOCK_GSTR_DATA)
        
        return transactions
    except Exception as e:
        return {"error": str(e)}
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)
