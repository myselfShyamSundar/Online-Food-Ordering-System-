# FoodFast — System Documentation (SDLC)

---

## Table of Contents
1. [Software Requirements Specification (SRS)](#1-software-requirements-specification-srs)
2. [System Architecture](#2-system-architecture)
3. [Data Flow Diagrams (DFDs)](#3-data-flow-diagrams-dfds)
4. [UML Diagrams](#4-uml-diagrams)
5. [Entity-Relationship Diagram (ERD)](#5-entity-relationship-diagram-erd)
6. [Database Schema & Data Dictionary (MySQL)](#6-database-schema--data-dictionary-mysql)
7. [API Documentation](#7-api-documentation)
8. [Project Setup & IntelliJ IDEA Running Guide](#8-project-setup--intellij-idea-running-guide)

---

## 1. Software Requirements Specification (SRS)

### 1.1 Purpose & Scope
**FoodFast** is a full-stack Online Food Ordering System designed to connect customers with local restaurants, provide seamless food catalog browsing, enable real-time shopping cart management, process orders, and offer live order dispatch tracking for restaurant administrators.

### 1.2 User Roles
1. **Customer / User**:
   - Browse restaurants, food items, and categories.
   - Filter dishes by diet (Vegetarian, Spicy), cuisine type, or search terms.
   - Inspect nutritional info & prep times via food detail modals.
   - Add/Remove cart items, apply promo discount codes (`FOOD10`).
   - Place orders with delivery address and payment choice (COD, Credit Card, UPI).
   - Track order status in real-time (`Pending` → `Preparing` → `Out for Delivery` → `Delivered`).
2. **Admin / Restaurant Manager**:
   - Access Admin Portal with secure JWT role validation.
   - View revenue metrics, total order statistics, active order count.
   - Live update dispatch statuses for customer orders.

### 1.3 Non-Functional Requirements
- **Performance**: Page loads and menu searches execute under 200ms.
- **Security**: Passwords hashed using `bcryptjs` with salt factor 10. API routes guarded by Bearer JWT tokens.
- **Usability**: Clean responsive user interface with Dark Mode and Light Mode support.
- **Reliability**: MySQL Database Support + Graceful In-Memory Auto Fallback.

---

## 2. System Architecture

```mermaid
graph TD
    Client["React.js Frontend (Vite)"]
    API["Node.js / Express.js REST API"]
    Auth["JWT & Bcrypt Auth Middleware"]
    DB_MySQL[(MySQL Database)]

    Client -->|HTTP / JSON Requests| API
    API -->|Route Security Check| Auth
    API -->|SQL Queries| DB_MySQL
    API -->|JSON Response| Client
```

---

## 3. Data Flow Diagrams (DFDs)

### 3.1 DFD Level 0 (Context Diagram)

```mermaid
graph TD
    User["Customer / User"]
    Admin["Restaurant Admin"]
    System(("FoodFast System"))
    DB[(MySQL Database)]

    User -->|Browse Foods & Place Orders| System
    System -->|Order Status & Confirmation| User
    Admin -->|Update Dispatch Status & Manage Menu| System
    System -->|Revenue & Order Metrics| Admin
    System <-->|Read / Write Tables| DB
```

### 3.2 DFD Level 1 (Detailed Data Flow)

```mermaid
graph TD
    subgraph Client Layer
        U["Customer"]
        A["Admin"]
    end

    subgraph Processes
        P1["1.0 Auth Process"]
        P2["2.0 Catalog & Search Process"]
        P3["3.0 Cart & Checkout Process"]
        P4["4.0 Order Tracking & Dispatch"]
    end

    subgraph Data Stores
        D1[("D1 Users Store")]
        D2[("D2 Restaurants & Food Store")]
        D3[("D3 Orders Store")]
    end

    U -->|Login Credentials| P1
    P1 <-->|Validate User| D1
    
    U -->|Search & Filter Query| P2
    P2 <-->|Query Foods & Restaurants| D2

    U -->|Place Order Request| P3
    P3 -->|Save New Order| D3

    A -->|Update Status| P4
    P4 <-->|Update & Fetch Orders| D3
    P4 -->|Live Status Feed| U
```

---

## 4. UML Diagrams

### 4.1 Use Case Diagram

```mermaid
graph LR
    Customer((Customer))
    Admin((Admin))

    subgraph FoodFast Core Features
        UC1(Register / Login)
        UC2(Browse Restaurants & Foods)
        UC3(Search & Filter Menu)
        UC4(Manage Cart & Apply Promos)
        UC5(Place Order & Checkout)
        UC6(Track Live Order Status)
        UC7(Manage Order Dispatch)
        UC8(View Dashboard Analytics)
    end

    Customer --> UC1
    Customer --> UC2
    Customer --> UC3
    Customer --> UC4
    Customer --> UC5
    Customer --> UC6

    Admin --> UC1
    Admin --> UC7
    Admin --> UC8
```

### 4.2 Class Diagram

```mermaid
classDiagram
    class User {
        +Int id
        +String name
        +String email
        +String password
        +String role
        +String phone
        +register()
        +login()
        +matchPassword()
    }

    class Restaurant {
        +Int id
        +String name
        +String description
        +String cuisine
        +Float rating
        +String delivery_time
        +Float delivery_fee
        +String image
        +Boolean is_open
    }

    class FoodItem {
        +Int id
        +Int restaurant_id
        +String name
        +String description
        +Float price
        +String category
        +String image
        +Boolean is_vegetarian
        +Boolean is_spicy
    }

    class Order {
        +Int id
        +Int user_id
        +Int restaurant_id
        +Float total_amount
        +String status
        +String payment_method
        +createOrder()
        +updateStatus()
    }

    User "1" -- "0..*" Order : places
    Restaurant "1" -- "0..*" FoodItem : offers
    Restaurant "1" -- "0..*" Order : receives
    Order "1" *-- "1..*" FoodItem : contains
```

---

## 5. Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    RESTAURANTS ||--o{ FOOD_ITEMS : menu
    RESTAURANTS ||--o{ ORDERS : handles
    ORDERS ||--|{ ORDER_ITEMS : contains
    FOOD_ITEMS ||--o{ ORDER_ITEMS : snapshot

    USERS {
        INT id PK
        VARCHAR name
        VARCHAR email UK
        VARCHAR password
        ENUM role
        VARCHAR phone
    }

    RESTAURANTS {
        INT id PK
        VARCHAR name
        TEXT description
        VARCHAR cuisine
        DECIMAL rating
        VARCHAR delivery_time
        DECIMAL delivery_fee
    }

    FOOD_ITEMS {
        INT id PK
        INT restaurant_id FK
        VARCHAR name
        ENUM category
        DECIMAL price
        BOOLEAN is_vegetarian
        BOOLEAN is_spicy
    }

    ORDERS {
        INT id PK
        INT user_id FK
        INT restaurant_id FK
        DECIMAL total_amount
        ENUM status
        ENUM payment_method
        TIMESTAMP created_at
    }

    ORDER_ITEMS {
        INT id PK
        INT order_id FK
        INT food_item_id FK
        VARCHAR name
        DECIMAL price
        INT quantity
    }
```

---

## 6. Database Schema & Data Dictionary (MySQL)

### 6.1 MySQL Schema Structure (`database.sql`)

```sql
CREATE DATABASE IF NOT EXISTS foodfast_db;
USE foodfast_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    phone VARCHAR(20) DEFAULT '',
    street VARCHAR(255) DEFAULT '',
    city VARCHAR(100) DEFAULT '',
    zip_code VARCHAR(20) DEFAULT ''
);

CREATE TABLE restaurants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    cuisine VARCHAR(255) NOT NULL,
    rating DECIMAL(3,2) DEFAULT 4.5,
    delivery_time VARCHAR(50) DEFAULT '25-35 min',
    delivery_fee DECIMAL(5,2) DEFAULT 2.99,
    image VARCHAR(500) NOT NULL
);

CREATE TABLE food_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    restaurant_id INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    price DECIMAL(6,2) NOT NULL,
    category ENUM('Burgers', 'Pizza', 'Asian', 'Desserts', 'Healthy', 'Drinks', 'Sides') NOT NULL,
    image VARCHAR(500) NOT NULL,
    is_vegetarian BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);
```

---

## 7. API Documentation

### 7.1 Authentication Endpoints (`/api/auth`)
| Method | Endpoint | Access | Request Body | Description |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | Public | `{ name, email, password, role }` | Register new user & return JWT token |
| `POST` | `/api/auth/login` | Public | `{ email, password }` | Authenticate user & return JWT token |
| `GET` | `/api/auth/profile` | Private | Header: `Authorization: Bearer <token>` | Fetch logged-in profile |

### 7.2 Restaurant & Food Endpoints (`/api/restaurants`, `/api/food`)
| Method | Endpoint | Access | Parameters | Description |
|---|---|---|---|---|
| `GET` | `/api/restaurants` | Public | `?search=burger&cuisine=Italian` | List all restaurants |
| `GET` | `/api/restaurants/:id` | Public | `id` | Get restaurant with menu |
| `GET` | `/api/food` | Public | `?search=pizza&category=Pizza&isVeg=true` | List food items |

### 7.3 Orders Endpoints (`/api/orders`)
| Method | Endpoint | Access | Request Body | Description |
|---|---|---|---|---|
| `POST` | `/api/orders` | Private | `{ orderItems, deliveryAddress, paymentMethod, totalAmount }` | Create new food order |
| `GET` | `/api/orders/myorders` | Private | - | Get customer orders history |
| `GET` | `/api/orders` | Admin | - | Get all system orders |
| `PUT` | `/api/orders/:id/status` | Admin | `{ status: "Preparing" }` | Update order dispatch status |

---

## 8. Project Setup & IntelliJ IDEA Running Guide

### Quick Start Guide inside IntelliJ IDEA Terminal (`Alt + F12`)

1. **Install Dependencies**:
   ```powershell
   npm run setup
   ```

2. **Start Backend Server**:
   ```powershell
   npm run backend
   ```

3. **Start Frontend App (in a 2nd Terminal Tab)**:
   ```powershell
   npm run frontend
   ```

4. **Access in Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Demo Accounts:
- **Customer**: `user@foodfast.com` / `user123`
- **Admin**: `admin@foodfast.com` / `admin123`
