# MERN App

A starter MERN (MongoDB, Express, React, Node) stack project with a working
CRUD example ("items" list).

```
mern-app/
├── backend/                Express + MongoDB API
│   ├── config/db.js        Mongoose connection
│   ├── models/Item.js      Example schema
│   ├── controllers/        Route handlers (CRUD)
│   ├── routes/             API routes (/api/items)
│   ├── middleware/         (empty — add auth/error middleware here)
│   ├── server.js           App entry point
│   └── .env                Environment variables (PORT, MONGO_URI)
└── frontend/               React (Vite)
    ├── src/
    │   ├── api/items.js     Axios API helpers
    │   ├── App.jsx          Example UI
    │   └── main.jsx         Entry point
    └── vite.config.js       Dev server + /api proxy to backend
```

## Prerequisites (not yet installed on this machine)

You need **Node.js** (which includes npm) and **MongoDB**.

### 1. Install Node.js

Easiest options on macOS:

- Download the macOS installer from <https://nodejs.org> (choose the LTS version), **or**
- Install Homebrew first, then Node:
  ```bash
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  brew install node
  ```

Verify:
```bash
node --version
npm --version
```

### 2. Install MongoDB

- **Local** (via Homebrew):
  ```bash
  brew tap mongodb/brew
  brew install mongodb-community
  brew services start mongodb-community
  ```
  This serves the default `mongodb://127.0.0.1:27017` used in `backend/.env`.

- **Or use MongoDB Atlas** (free cloud DB): create a cluster at
  <https://www.mongodb.com/atlas>, get the connection string, and paste it into
  `backend/.env` as `MONGO_URI`.

## Running the app

Open two terminals.

**Terminal 1 — backend:**
```bash
cd backend
npm install
npm run dev        # starts on http://localhost:5000
```

**Terminal 2 — frontend:**
```bash
cd frontend
npm install
npm run dev        # starts on http://localhost:5173
```

Open <http://localhost:5173>. The Vite dev server proxies `/api/*` calls to the
backend at port 5000, so there are no CORS issues in development.

## API endpoints

| Method | Route             | Description       |
| ------ | ----------------- | ----------------- |
| GET    | /api/health       | Server health     |
| GET    | /api/items        | List all items    |
| GET    | /api/items/:id    | Get one item      |
| POST   | /api/items        | Create an item    |
| PUT    | /api/items/:id    | Update an item    |
| DELETE | /api/items/:id    | Delete an item    |
