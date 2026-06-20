# 🧺 LaundryPro — Laundry Order Management System

A full-stack web app I built to help a dry cleaning store manage their daily operations — creating orders, tracking status, calculating bills, and viewing store performance.

---

## 🔗 Live Demo

- **Frontend:** https://laundry-system-nu.vercel.app
- **Backend API:** https://laundry-system-eqpe.onrender.com

**Login:** `admin` / `admin123`

---

## 💡 Why I Built This

A local dry cleaning store was managing everything on paper — order slips, manual billing, no way to track which clothes were ready. I built this to digitize their workflow so they can create orders instantly, track each one from received to delivered, and see their daily revenue without doing math manually.

---

## ✅ Features

- **Create Orders** — Pick customer details, select garments, quantities auto-calculate the total bill. Every order gets a unique ID like `LD-0001`
- **Status Tracking** — Move orders through `RECEIVED → PROCESSING → READY → DELIVERED` with one click
- **Search & Filter** — Find any order by customer name, phone number, order ID, or filter by status
- **Dashboard** — See total orders, revenue, active orders and a breakdown by status with charts
- **Garment Pricing** — Add, edit or remove garments and their prices anytime
- **Estimated Delivery** — Every order automatically gets a delivery date (3 days from creation)
- **JWT Authentication** — Secure login, session stored in localStorage

---

## 🛠️ Tech Stack

| Part | What I Used |
|------|------------|
| Frontend | React 18, React Router v6, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (free M0 cluster) |
| Auth | JWT + bcryptjs |
| Hosting | Render (backend) + Vercel (frontend) |

---

## ⚙️ Setup — Run Locally

### Requirements
- Node.js v18+
- MongoDB Atlas account (free)

### 1. Clone the repo
```bash
git clone https://github.com/Rishupandey108/laundry-system.git
cd laundry-system
```

### 2. Backend
```bash
cd backend
npm install
```

Create a `.env` file inside `/backend`:
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=any_random_secret_key
NODE_ENV=development
```

Run it:
```bash
npm run dev
```

### 3. Frontend
```bash
cd frontend
npm install
npm start
```

App opens at `http://localhost:3000`

Default login: `admin` / `admin123` (auto-created on first run)

---

## 🌐 Deployment

**Backend → Render.com**
- Root directory: `backend`
- Build: `npm install`
- Start: `npm start`
- Add the 3 environment variables from `.env`

**Frontend → Vercel**
- Root directory: `frontend`
- Add env variable: `REACT_APP_API_URL=your_render_url`

---

## 🤖 AI Usage Report

I used **Claude AI** heavily throughout this project. Here's an honest breakdown:

### Where AI helped
- Initial project structure and folder layout
- Writing boilerplate Express routes and Mongoose schemas
- React component structure for dashboard and order creation
- CSS dark theme variables and layout system
- JWT middleware and bcrypt password hashing logic

### Prompts I used
- *"Build a Node.js Express REST API for laundry order management with MongoDB, JWT auth, and these routes: create order, update status, filter orders, dashboard stats"*
- *"Create a React order creation page where user selects garments from a grid, adjusts quantity, and sees a live bill summary on the right side"*
- *"Write a MongoDB aggregation to get total revenue, orders per status, and daily revenue for last 7 days"*

### Where AI got it wrong / what I fixed
- AI used `mongodb+srv://` with special characters in password which caused `querySrv ECONNREFUSED` errors — had to URL-encode the password as `%7B` and `%7D`
- AI generated `dns: { order: 'ipv4first' }` in mongoose options which isn't a valid field in older versions — removed it
- The initial build command on Render defaulted to `yarn npm install` which failed — fixed it to `npm install`
- AI put pricing section in the landing page which wasn't needed for a single-store app — rewrote the landing page copy

### What I improved myself
- Added URL-encoded MongoDB password handling
- Simplified landing page to focus on single store use case (removed pricing tiers)
- Fixed Render deployment config (build command)
- Handled the branch naming issue between `master` and `main` during GitHub push

---

## ⚖️ Tradeoffs

### What I skipped
- WhatsApp/SMS notifications when order is ready (needs paid Twilio API)
- Print invoice / receipt generation
- Multi-store or multi-branch support
- Role-based access control (staff vs admin permissions in UI)

### What I'd add with more time
- Customer-facing order tracking page (no login needed, just enter order ID)
- WhatsApp button that opens chat with pre-filled message when order is READY
- Monthly revenue reports with export to PDF
- Barcode or QR code on each order slip

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login |
| GET | `/api/orders` | List orders (supports search, status filter) |
| POST | `/api/orders` | Create new order |
| GET | `/api/orders/:id` | Get single order |
| PATCH | `/api/orders/:id/status` | Update order status |
| DELETE | `/api/orders/:id` | Delete order |
| GET | `/api/dashboard` | Dashboard stats |
| GET | `/api/garments` | List garments |
| POST | `/api/garments` | Add garment |
| PUT | `/api/garments/:id` | Update garment price |
| DELETE | `/api/garments/:id` | Remove garment |

---

## 📸 Screenshots

Login → Dashboard → Create Order → Track Status

*(Add screenshots here)*

---

Built by **Rishu Pandey** — B.Tech CSE
GitHub: [@Rishupandey108](https://github.com/Rishupandey108)
