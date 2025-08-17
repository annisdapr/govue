# Go + Vue User Management (MySQL)

A minimal full-stack starter for **user management** built with:

- **Backend:** Go (Gin), GORM, JWT, MySQL  
- **Frontend:** Vue 3 + Vite (TypeScript), Composition API  
- **Auth:** Username/password with bcrypt + Bearer JWT  
- **Features:** Register, Login, Protected CRUD for Users

---

## Table of Contents
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [API Reference](#api-reference)
  - [Auth](#auth)
  - [Users (Protected)](#users-protected)
  - [Response Shapes](#response-shapes)
  - [Auth Flow](#auth-flow)
- [CORS & Middleware](#cors--middleware)
- [Environment Variables](#environment-variables)
- [Development Tips](#development-tips)
- [Production Notes](#production-notes)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## Project Structure

### Backend (Go)
```
│ .air.toml
│ .env
│ go.mod
│ go.sum
│ main.go
│
├───config
│ config.go
├───controllers
│ login.go
│ register.go
│ user.go
├───db
│ db.go
├───helpers
│ hash.go
│ jwt.go
│ validator.go
├───middlewares
│ auth.go
├───models
│ user.go
├───routes
│ routes.go
├───structs
│ err_res.go
│ success_res.go
│ user.go
└───tmp
```
### Frontend (Vue)
```
frontend
├───public
│ vite.svg
└───src
│ App.vue
│ main.ts
│ style.css
│ vite-env.d.ts
├───assets
│ vue.svg
├───components
│ SidebarMenu.vue
├───composables
│ │ useAuth.ts
│ ├───auth
│ │ useLogin.ts
│ │ useLogout.ts
│ │ useRegister.ts
│ └───user
│ useUserById.ts
│ useUserCreate.ts
│ useUserDelete.ts
│ useUsers.ts
│ useUserUpdate.ts
├───routes
│ index.ts
├───services
│ api.ts
└───views
├───admin
│ ├───dashboard
│ │ index.vue
│ └───users
│ create.vue
│ edit.vue
│ index.vue
├───auth
│ login.vue
│ register.vue
└───home
index.vue
```

---

## Tech Stack

**Backend**
- [Gin](https://gin-gonic.com/): HTTP framework
- [GORM](https://gorm.io/): ORM for MySQL
- [bcrypt](https://pkg.go.dev/golang.org/x/crypto/bcrypt): password hashing
- JWT utilities (custom helper)

**Frontend**
- Vue 3 + Vite + TypeScript
- Composition API composables for Auth & Users
- Simple router & API service wrapper

---

## Prerequisites

- Go ≥ 1.21
- Node.js ≥ 18 + npm (or pnpm/yarn)
- MySQL ≥ 8 (or MariaDB compatible)
- (Optional) [Air](https://github.com/cosmtrek/air) for live reload in dev

---

## Backend Setup

### Configure environment

Create `.env` in backend root:

```env
# HTTP server
APP_PORT=8080

# MySQL DSN (adjust host/user/password/db)
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASS=yourpassword
DB_NAME=govue

# JWT
JWT_SECRET=super-secret-change-me
```

### 3. Install & run

```bash
go mod tidy
go run main.go
```
or with hot reload

```bash
air
```

---

## Frontend Setup

### Configure API base URL
### Install & run

```bash
cd frontend
npm install
npm run dev
```

## API Reference

**Base path:** `http://localhost:8080/api`

---

### Auth

#### POST `/api/register`

Create a new user.

**Request**
```json
{
  "name": "Alice",
  "username": "alice",
  "email": "alice@example.com",
  "password": "Secret123!"
}
```
**Response**
Success (201)
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "Alice",
    "username": "alice",
    "email": "alice@example.com",
    "created_at": "2025-08-17 21:42:00",
    "updated_at": "2025-08-17 21:42:00"
  }
}
```
#### POST `/api/login`

Authenticate and receive a JWT.

**Request**
```json
{
  "username": "alice",
  "password": "Secret123!"
}
```
**Response**
Success (200)
```json
{
  "success": true,
  "message": "Login Success",
  "data": {
    "id": 1,
    "name": "Alice",
    "username": "alice",
    "email": "alice@example.com",
    "created_at": "2025-08-17 21:42:00",
    "updated_at": "2025-08-17 21:42:00",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6..."
  }
}
```

### Users (Protected)

> ⚠️ All endpoints below require header:  
> `Authorization: Bearer <JWT_TOKEN>`

---

#### GET `/api/users`  
List users.

#### GET `/api/users/:id`  
Get user by ID.

#### POST `/api/users`  
Create user.

#### PUT `/api/users/:id`  
Update user.

#### DELETE `/api/users/:id`  
Delete user.

---

### Response Shapes

**Success**
```json
{
  "success": true,
  "message": "Readable message",
  "data": {}
}
```
**Error**
```json
{
  "success": false,
  "message": "Readable error message",
  "errors": {}
}
```


