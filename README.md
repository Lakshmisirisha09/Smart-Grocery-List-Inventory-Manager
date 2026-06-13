# 🛒 Smart Grocery List & Inventory Manager

A full-stack MERN application to manage your grocery inventory with low-stock and expiry alerts.

## 🚀 Tech Stack
- **Frontend**: React.js, React Router v6, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT (JSON Web Tokens) + bcryptjs

## ✨ Features
- 🔐 User Registration & Login (JWT Auth)
- 📦 Add / Edit / Delete grocery items
- ➕ ➖ Quantity increment / decrement buttons
- 🔍 Search & filter by category
- ⚠️ Low-stock alerts dashboard
- ⏰ Expiry date tracking & alerts
- 🛍️ Auto-generated shopping list
- 📊 Dashboard with category breakdown

## 📁 Folder Structure
```
Smart-Grocery-Inventory-Manager/
├── server/          ← Express + MongoDB API
│   ├── config/      ← DB connection
│   ├── models/      ← User & GroceryItem schemas
│   ├── routes/      ← API endpoints
│   ├── controllers/ ← Business logic
│   ├── middleware/  ← JWT auth
│   └── server.js
├── client/          ← React frontend
│   └── src/
│       ├── pages/   ← All page components
│       ├── components/ ← Navbar, ProtectedRoute
│       ├── context/ ← AuthContext
│       └── services/ ← Axios API calls
└── README.md
```

## ⚙️ How to Run

### 1. Clone the project
```bash
git clone <your-repo-url>
cd Smart-Grocery-Inventory-Manager
```

### 2. Setup Backend
```bash
cd server
npm install
cp .env.example .env       # Edit MONGO_URI and JWT_SECRET
npm run dev
```

### 3. Setup Frontend
```bash
cd client
npm install
npm start
```

### 4. Open in browser
- Frontend → http://localhost:3000
- Backend API → http://localhost:5000

## 🔑 API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/grocery | Get all items |
| POST | /api/grocery | Add item |
| PUT | /api/grocery/:id | Update item |
| DELETE | /api/grocery/:id | Delete item |
| PATCH | /api/grocery/:id/quantity | Update quantity |
| GET | /api/grocery/alerts/lowstock | Low stock items |
| GET | /api/grocery/alerts/expiring | Expiring items |
| GET | /api/dashboard/summary | Dashboard stats |
