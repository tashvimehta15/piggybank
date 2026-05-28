# Piggybank — Personal Finance Dashboard

A full-stack personal finance dashboard built with Python, Flask, React, and Pandas. Upload your bank statements, track spending across all your cards, and get clear insights — without syncing a single account.

## What it does

- Upload bank statement CSVs and automatically import and categorize transactions
- Track spending across multiple credit and debit cards
- Visualize spending with donut charts, bar charts, and monthly trend lines
- Secure user authentication with JWT tokens
- Full dashboard with Overview, Accounts, Cards, Transactions, Analytics, and Settings tabs

## Tech Stack

**Backend**
- Python + Flask — REST API
- SQLite + SQLAlchemy — database
- Pandas — CSV parsing and data analysis
- Flask-JWT-Extended — authentication
- Flask-CORS — cross-origin requests

**Frontend**
- React + Vite
- React Router — multi-page navigation
- Recharts — data visualization
- Axios — API communication
- Glassmorphism UI design

## Features

- JWT-based signup, login, and protected routes
- Auto-categorization of transactions by keyword matching
- CSV statement upload with automatic Pandas parsing
- Spending summary by category, month, and card
- Export transactions to CSV
- Onboarding checklist for new users
- Glassmorphism dashboard design with frosted glass cards

## Getting Started

**Backend**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install flask flask-sqlalchemy flask-jwt-extended flask-cors pandas python-dotenv
python3 run.py
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

## Project Structure
