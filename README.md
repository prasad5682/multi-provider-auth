Multi-Provider OAuth 2.0 Authentication Service

A production-ready authentication service built with Node.js, Express, PostgreSQL, Prisma, Redis, and Docker.
It supports local authentication, Google OAuth, GitHub OAuth, JWT token management, and Role-Based Access Control (RBAC).

This project demonstrates how to build a secure, scalable authentication microservice suitable for modern web and mobile applications.

Features
Authentication

User registration with email and password

Secure password hashing using bcrypt

Login with JWT access and refresh tokens

OAuth Login

Google OAuth 2.0 login

GitHub OAuth login

Automatic user creation on first OAuth login

Linking OAuth accounts to users

Authorization

Role-Based Access Control (RBAC)

Admin-only endpoints

User profile management

Security

Rate limiting to prevent brute-force attacks

JWT authentication middleware

Input validation

Global error handling

Infrastructure

Docker containerization

PostgreSQL database

Redis caching

Prisma ORM

Health checks for services

Tech Stack
Technology	Purpose
Node.js	Backend runtime
Express.js	REST API framework
PostgreSQL	Database
Prisma	ORM
Redis	Cache / session store
JWT	Authentication tokens
Passport.js	OAuth authentication
Docker	Containerization
Docker Compose	Multi-service orchestration
Project Structure
multi-provider-auth
│
├── src
│   ├── config
│   │   ├── prisma.js
│   │   └── passport.js
│   │
│   ├── controllers
│   │   ├── auth.controller.js
│   │   └── users.controller.js
│   │
│   ├── middleware
│   │   ├── auth.middleware.js
│   │   ├── rbac.middleware.js
│   │   ├── rateLimit.middleware.js
│   │   └── error.middleware.js
│   │
│   ├── routes
│   │   ├── auth.routes.js
│   │   └── users.routes.js
│   │
│   ├── services
│   │   └── auth.service.js
│   │
│   ├── utils
│   │   └── jwt.js
│   │
│   ├── app.js
│   └── server.js
│
├── prisma
│   └── schema.prisma
│
├── seeds
│   └── seed.sql
│
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── submission.json
└── README.md
Environment Variables

Create a .env file using .env.example.

Example:

API_PORT=8080

DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=auth_service

DATABASE_URL=postgresql://postgres:postgres@db:5432/auth_service

REDIS_URL=redis://cache:6379

JWT_SECRET=your-secret
JWT_REFRESH_SECRET=your-refresh-secret

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
Running the Project with Docker
Build and start all services
docker-compose up --build

This starts:

Service	Port
Node API	8080
PostgreSQL	5432
Redis	6379
Test Health Endpoint
http://localhost:8080/health

Expected response:

{
  "status": "OK"
}
API Endpoints
Authentication
Register
POST /api/auth/register

Request:

{
"name": "John Doe",
"email": "john@example.com",
"password": "Password123"
}

Response:

{
"id": "uuid",
"name": "John Doe",
"email": "john@example.com",
"role": "user"
}
Login
POST /api/auth/login

Response:

{
"accessToken": "jwt",
"refreshToken": "jwt"
}
Refresh Token
POST /api/auth/refresh

Request:

{
"refreshToken": "jwt"
}

Response:

{
"accessToken": "new_jwt"
}
OAuth Endpoints
Google Login
GET /api/auth/google
Google Callback
GET /api/auth/google/callback
GitHub Login
GET /api/auth/github
GitHub Callback
GET /api/auth/github/callback
User Endpoints
Get Current User
GET /api/users/me

Headers:

Authorization: Bearer <accessToken>
Update Profile
PATCH /api/users/me
Admin Endpoint
List All Users
GET /api/users

Requires:

role = admin
Rate Limiting

Authentication endpoints are protected:

POST /api/auth/login
POST /api/auth/register

Limit:

10 requests per minute per IP
Database Schema
Users Table
Column	Type
id	UUID
email	VARCHAR
password_hash	VARCHAR
name	VARCHAR
role	VARCHAR
created_at	TIMESTAMP
Auth Providers Table
Column	Type
id	UUID
user_id	UUID
provider	VARCHAR
provider_user_id	VARCHAR
Seed Users

Initial test users are created via seed scripts.

Example:

admin@example.com
AdminPassword123!
user@example.com
UserPassword123!