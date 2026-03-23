from models.transaction import Transaction
from typing import List

class GSTMatcher:
    """
    Reconciles categorized transactions with GST Input Tax Credit (GSTR-2B) data.
    """
    @staticmethod
    def reconcile(transactions: List[Transaction], gstr_data: List[dict]) -> List[Transaction]:
        for txn in transactions:
            if txn.type == "DEBIT" and txn.category not in ["Bank Fees"]:
                # Simple matching logic: find invoice with same amount
                match = next((item for item in gstr_data if abs(item['amount'] - txn.amount) < 1.0), None)
                if match:
                    txn.gst_matched = True
                    txn.gst_amount = match['gst']
                else:
                    txn.gst_matched = False
                    txn.gst_amount = 0.0
            else:
                # Not applicable for credits or fees
                txn.gst_matched = True 
                txn.gst_amount = 0.0
        return transactions
