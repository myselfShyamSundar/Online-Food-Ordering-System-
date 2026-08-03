# FoodFast — Online Food Ordering System

A full-stack web application for online food ordering built with **React.js**, **Node.js**, **Express.js**, and **MySQL**.

![FoodFast UI Banner](https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80)

---

## Features

- **Restaurant Directory & Menu Catalog**: View restaurants with ratings, delivery fees, ETA, and food items.
- **Search & Category Filters**: Search food items by name, diet preference (Veg / Non-Veg), or categories (Burgers, Pizza, Asian, Healthy, Desserts, Drinks).
- **Cart & Promo Support**: Add/remove items, adjust quantities, calculate subtotal and apply discount coupons (e.g., `FOOD10`).
- **User Authentication**: User registration and login using JWT (JSON Web Tokens) and bcrypt password hashing.
- **Order Tracking**: Order history page with status updates (Pending, Preparing, Out for Delivery, Delivered).
- **Admin Dashboard**: Admin view to manage orders and update dispatch status.

---

## Tech Stack

- **Frontend**: React 18, Vite, Lucide Icons, Custom CSS
- **Backend**: Node.js, Express.js, MySQL2, JWT, BcryptJS
- **Database**: MySQL (`database.sql`) with automatic In-Memory fallback mode

---

## How to Run the Project

### 1. Install Dependencies
```bash
npm run setup
```

### 2. Import Database (Optional)
Import `database.sql` into MySQL Workbench or phpMyAdmin.

### 3. Start Backend & Frontend

**Backend Server (Port 5000):**
```bash
npm run backend
```

**Frontend App (Port 3000):**
```bash
npm run frontend
```

Access the app in your browser at `http://localhost:3000`.

---

## Demo Credentials

| Role | Email | Password | Features |
|---|---|---|---|
| Customer | `user@foodfast.com` | `user123` | Cart, Checkout, Track Orders |
| Admin | `admin@foodfast.com` | `admin123` | Dashboard & Order Status Update |

---

## Project Structure

```
Online Food Ordering System/
├── database.sql         # MySQL schema and sample data script
├── DOCUMENTATION.md     # Full project documentation (SRS, DFD, UML, ERD)
├── README.md            # Project guide
├── package.json         # Scripts for setup and running
├── backend/             # Node.js + Express API server
└── frontend/            # React.js application
```
