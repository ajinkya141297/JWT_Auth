# ⚡ React Auth App

A full-featured React application built with Vite demonstrating:
- ✅ JWT Authentication
- ✅ Controlled Forms with Validations
- ✅ Protected Routes (Route Guards)
- ✅ API Integration (GET & POST)
- ✅ Search & Sorting
- ✅ React Router v6

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm run dev
```

### 3. Open in browser
```
http://localhost:5173
```

---

## 🔐 Demo Credentials
| Username | Password    |
|----------|-------------|
| emilys   | emilyspass  |

---

## 📁 Folder Structure
```
src/
├── components/
│   ├── Navbar/         → Sticky nav bar (visible after login)
│   └── ProtectedRoute/ → Route guard component
├── pages/
│   ├── Login/          → Login form with validations
│   ├── Profile/        → User profile display
│   ├── Users/          → Users table with search
│   └── Products/       → Products table with sort
├── services/
│   └── api.js          → All API calls (DummyJSON)
├── App.jsx             → Route definitions
└── main.jsx            → Entry point
```

---

## 🌐 API Used
[DummyJSON](https://dummyjson.com) — Free fake REST API

| Endpoint                    | Method | Usage             |
|-----------------------------|--------|-------------------|
| `/auth/login`               | POST   | Login + JWT token |
| `/users?limit=30`           | GET    | Users table       |
| `/products?limit=30`        | GET    | Products table    |

---

## ✨ Features Overview

| Page      | Route       | Features                                       |
|-----------|-------------|------------------------------------------------|
| Login     | `/login`    | Controlled form, validations, toast messages   |
| Profile   | `/profile`  | User info from JWT, logout                     |
| Users     | `/users`    | Table, search by first name                    |
| Products  | `/products` | Table, sort by price (asc/desc)                |
