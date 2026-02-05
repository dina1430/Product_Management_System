# Product Management System

A full-stack product and sales management system with a Node.js/Express API and a Flutter client.

## Overview
This repository contains:
- **Backend** (Node.js + Express + MongoDB) in the repo root.
- **Flutter app** in `mini_shop_system/`.

Key features:
- JWT authentication and role-based authorization
- Product catalog and stock tracking
- Sales creation with automatic stock deduction
- Payments with paid/partial/unpaid status

## Tech Stack
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT
- **Frontend:** Flutter, Dart

## Repository Structure
```
.
├── app.js
├── server.js
├── controllers/
├── middleware/
├── models/
├── routes/
├── DB/
├── mini_shop_system/   # Flutter app
└── verify_shop.js      # Backend flow verification script
```

## Prerequisites
- Node.js (LTS)
- pnpm (recommended) or npm
- MongoDB (local or Atlas)
- Flutter SDK

## Setup

### 1) Backend
```bash
pnpm install
```

Create `.env` in the repo root:
```env
PORT=4003
DATABASE=mongodb+srv://<user>:<password>@cluster0.mongodb.net/products?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_jwt_secret
jWT_EXPIRES_IN=90d
```

Start the API:
```bash
pnpm start
```

API base URL (local):
```
http://localhost:4003/api
```

### 2) Flutter app
```bash
cd mini_shop_system
flutter pub get
```

Run the app with the correct API base URL:
- **iOS simulator**
```bash
flutter run --dart-define=API_BASE_URL=http://localhost:4003/api
```

- **Android emulator**
```bash
flutter run --dart-define=API_BASE_URL=http://10.0.2.2:4003/api
```

- **Physical device (LAN IP)**
```bash
flutter run --dart-define=API_BASE_URL=http://<YOUR_LAPTOP_IP>:4003/api
```

## Environment Variables (Sample)
```env
PORT=4003
DATABASE=mongodb+srv://<user>:<password>@cluster0.mongodb.net/products?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_jwt_secret
jWT_EXPIRES_IN=90d
```

## API Endpoints
Base: `/api`

### Auth / Users
- `POST /users/signup` (public)
- `POST /users/login` (public)
- `GET /users` (Admin, Super-admin)
- `GET /users/:id` (Admin, Super-admin, customer)
- `POST /users` (Super-admin only)

### Products
- `GET /products` (authenticated)
- `GET /products/:id` (authenticated)
- `POST /products` (Admin, Super-admin)
- `PATCH /products/:id` (Admin, Super-admin)
- `DELETE /products/:id` (Admin, Super-admin)

### Sales
- `GET /sales` (Admin, Super-admin, customer*)
- `GET /sales/:id` (Admin, Super-admin, customer*)
- `POST /sales` (Admin, Super-admin)

*Customers only see their own sales.

### Payments
- `POST /payments` (Admin, Super-admin)
- `GET /payments/sale/:saleId` (Admin, Super-admin, customer*)

## Verification Script
To validate backend flow end-to-end:
```bash
node verify_shop.js
```
Make sure the backend is running first.

## Jira Workflow
Suggested workflow:
- Backlog
- To Do
- In Progress
- In Review
- Done

If you use sprints, assign each task to a sprint with clear scope and acceptance criteria.

## Contributors
- Said Abdirahman — Authentication & Authorization — https://github.com/saidAbdirahman
- Abukar Mohamed Hussein — Flutter UI and Figma Design — https://github.com/bakaroo01
- dinasheikh32 — Flutter ↔ Backend Integration — https://github.com/dina1430
- Sagal — Database Design & Models — https://github.com/SagalShariif
- Yacquub — Controllers & Model Integration — https://github.com/yacka28

## Troubleshooting
- **Duplicate phone/email on signup:** these are unique fields in `models/userModel.js`.
- **401 Unauthorized:** make sure `Authorization: Bearer <token>` is sent.
- **Mobile device cannot reach backend:** use your laptop’s LAN IP via `API_BASE_URL`.
