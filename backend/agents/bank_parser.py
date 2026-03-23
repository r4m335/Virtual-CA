import csv
from typing import List
from models.transaction import Transaction
import uuid
from datetime import datetime

class BankParser:
    @staticmethod
    def parse_csv(file_path: str) -> List[Transaction]:
        """
        Mock parser for Bank CSV statements.
        Expects columns: Date, Description, Debit, Credit
        """
        transactions = []
        with open(file_path, mode='r', encoding='utf-8-sig') as file:
            reader = csv.DictReader(file)
            for row in reader:
                credit_str = row.get('Credit', '').strip()
                debit_str = row.get('Debit', '').strip()
                
                credit = float(credit_str) if credit_str else 0.0
                debit = float(debit_str) if debit_str else 0.0
                
                amt = credit if credit > 0 else debit
                txn_type = "CREDIT" if credit > 0 else "DEBIT"
                
                date_str = row.get('Date', '').strip()
                try:
                    # Attempt standard ISO parsing or fallback to today
                    txn_date = datetime.strptime(date_str, "%Y-%m-%d").date()
                except ValueError:
                    txn_date = datetime.today().date()
                    
                txn = Transaction(
                    id=str(uuid.uuid4()),
                    date=txn_date,
                    description=row.get('Description', ''),
                    amount=amt,
                    type=txn_type
                )
                transactions.append(txn)
        return transactions
