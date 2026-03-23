# Virtual CA - Autonomous Compliance Agent

Virtual CA is an agentic AI system designed to automate compliance, categorize transactions, reconcile GST, and generate audit-ready financials for small businesses.

## Features
- **Bank Statement Processing**: Automatically ingests and parses CSV bank statements.
- **AI Categorization Engine**: Uses heuristics/LLM to classify transactions into accounting ledger categories (e.g., Software Subscriptions, Cloud Hosting).
- **GST Reconciliation**: Cross-references categorized debits with mock GSTR-2B data to track matched Input Tax Credits (ITC) and flag mismatches.
- **Modern Dashboard**: A premium, glassmorphic UI built with Next.js, Tailwind CSS, and Framer Motion to review transactions, pending approvals, and GST status.

## Tech Stack
- **Frontend**: Next.js (React), Tailwind CSS, Framer Motion, Lucide Icons, Axios.
- **Backend**: Python, FastAPI, Pydantic, python-multipart.

## Getting Started

### 1. Run the Backend API
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   pip install python-multipart
   ```
4. Start the FastAPI server:
   ```bash
   python -m uvicorn main:app --port 8000 --reload
   ```
   *(Running on http://localhost:8000)*

### 2. Run the Next.js Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *(Running on http://localhost:3000)*

### 3. Usage
- Open your browser and go to `http://localhost:3000`.
- Upload a bank statement CSV (you can find `sample_bank_statement.csv` in the root).
- Click "Run Agent" to process the statement and interact with the AI-categorized ledger.

## Project Structure
- `/backend`: Python FastAPI application containing the agentic pipelines.
- `/frontend`: Next.js web application for the dashboard interface.
- `sample_bank_statement.csv`: Included sample dataset for testing.
