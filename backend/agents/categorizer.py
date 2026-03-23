import os
from models.transaction import Transaction

class CategorizerAgent:
    """
    Categorizes raw bank transactions into accounting heads.
    For the MVP, we use rule-based heuristics simulating an LLM,
    but this interface scales directly to an LLM call.
    """
    CATEGORIES = [
        "Software Subscriptions",
        "Office Supplies",
        "Travel & Meals",
        "Cloud Hosting",
        "Client Payments",
        "Bank Fees",
        "Miscellaneous"
    ]

    @staticmethod
    def categorize(transaction: Transaction) -> str:
        desc = transaction.description.lower()
        if "aws" in desc or "google cloud" in desc or "digitalocean" in desc:
            return "Cloud Hosting"
        if "github" in desc or "adobe" in desc or "slack" in desc:
            return "Software Subscriptions"
        if "flight" in desc or "hotel" in desc or "uber" in desc or "restaurant" in desc:
            return "Travel & Meals"
        if "fee" in desc or "charge" in desc:
            return "Bank Fees"
        if transaction.type == "CREDIT":
            return "Client Payments"
        
        # Fallback category
        return "Miscellaneous"

    @staticmethod
    def process_transactions(transactions: list[Transaction]) -> list[Transaction]:
        for txn in transactions:
            txn.category = CategorizerAgent.categorize(txn)
            # Assign lower confidence to Miscellaneous to trigger human review
            txn.confidence_score = 0.95 if txn.category != "Miscellaneous" else 0.50
        return transactions
