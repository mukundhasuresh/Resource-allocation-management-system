# Resource Allocation Management System

---

## Project Overview

The **Resource Allocation Management System** is a full-stack web application that allows users to request resources and administrators to manage and approve allocations.

The system strictly enforces a **critical business rule**:

> ⚠ A resource can be allocated to **only one user at a time**.

This rule is enforced at the backend using real database state and role-based authorization.

---

## Features

### Authentication & Authorization
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Role-based access control (USER / ADMIN)
- Protected backend APIs and frontend routes

---

### USER Capabilities
- Login and logout
- View available resources
- Request allocation of a resource
- View allocation status (PENDING / APPROVED / REJECTED)
- Can view **only their own** allocation data

---

### 🛠 ADMIN Capabilities
- Login and logout
- Create and manage resources
- View all allocation requests
- Approve or reject allocation requests
- Enforce single-allocation business rule

---

## Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- Plain CSS (no Tailwind)
- Hover effects and responsive UI

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT (jsonwebtoken)
- bcrypt
- dotenv

### Tools
- Git & GitHub
- Postman (API testing)

---

## Database Schema (PostgreSQL)

### users
| Column | Type | Description |
|------|------|------------|
| id | SERIAL | Primary key |
| name | VARCHAR | User name |
| email | VARCHAR | Unique email |
| password | TEXT | Hashed password |
| role | ENUM | USER / ADMIN |

---

### resources
| Column | Type | Description |
|------|------|------------|
| id | SERIAL | Primary key |
| name | VARCHAR | Resource name |
| description | TEXT | Resource description |
| is_allocated | BOOLEAN | Allocation status |

---

### allocations
| Column | Type | Description |
|------|------|------------|
| id | SERIAL | Primary key |
| userId | INTEGER | Foreign key → users |
| resourceId | INTEGER | Foreign key → resources |
| status | ENUM | PENDING / APPROVED / REJECTED |

---

## API Endpoints

### Authentication
| Method | Endpoint | Access |
|------|--------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |

---

### Resources
| Method | Endpoint | Access |
|------|--------|--------|
| POST | /api/resources | ADMIN |
| GET | /api/resources | USER, ADMIN |

---

### Allocations
| Method | Endpoint | Access |
|------|--------|--------|
| POST | /api/allocations/request | USER |
| GET | /api/allocations/my | USER |
| GET | /api/allocations | ADMIN |
| PUT | /api/allocations/:id/approve | ADMIN |
| PUT | /api/allocations/:id/reject | ADMIN |

---

## Business Rule Enforcement

- Before approving an allocation, the backend checks:
  - `resource.is_allocated`
- If the resource is already allocated:
  - Approval is rejected
- This ensures:
  - No duplicate allocation
  - Real database state is always respected

---

## Frontend Pages

- `/` → Login
- `/register` → Register
- `/user` → User Dashboard
- `/admin` → Admin Dashboard

### UI Highlights
- Centered authentication pages
- Card-based dashboards
- Hover effects on buttons
- Navbar with role display and logout

---
## Environment Variables

### Backend (`.env`)
```env
PORT=5000
DB_NAME=resource_db
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
JWT_SECRET=your_jwt_secret
```
---
### Developed by Mukundha S
