# Expense Tracker

A fullstack expense tracking app to manage income and expenses with monthly and yearly summaries.

## Tech Stack

- Frontend: React.js + Recharts
- Backend: Node.js + Express.js
- Database: MongoDB

## Features

- User registration and login with JWT auth
- Add, edit, delete income and expense transactions
- Filter by type, category, sort by date or amount
- Monthly summary with category breakdown
- Yearly summary with bar chart (Recharts)
- Secure CRUD APIs with user-scoped data

## Project Structure

```
expense-tracker/
  backend/
    models/
    routes/
    controllers/
    middleware/
    server.js
  frontend/
    src/
      components/
      pages/
      context/
```

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Fill in MONGO_URI and JWT_SECRET
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm start
```

Backend runs on port 5001 by default. Make sure MongoDB is running.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |
| GET | /api/transactions | List transactions (filter/sort/paginate) |
| POST | /api/transactions | Create transaction |
| PUT | /api/transactions/:id | Update transaction |
| DELETE | /api/transactions/:id | Delete transaction |
| GET | /api/summary/monthly | Monthly summary with category breakdown |
| GET | /api/summary/yearly | Yearly month-by-month summary |
