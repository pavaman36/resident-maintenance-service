# Apartment Maintenance Management System (BTIN331 - Problem Statement 28)

Full-stack web application where residents can submit maintenance requests and admins can manage requests and update completion status.

## Folder Structure

```text
backend/
├── controllers/
├── data/
├── middleware/
├── routes/
├── server.js
└── package.json

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── App.jsx
└── package.json
```

## Run Locally

### 1. Backend (`http://localhost:5001`)
```bash
cd backend
npm install
cp .env.example .env
npm start
```

### 2. Frontend (`http://localhost:5173`)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Default Admin credentials: `admin@apartment.com` / `admin123`
