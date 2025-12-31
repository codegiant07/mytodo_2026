# Authentication API Documentation

## Overview

The Todo App includes JWT-based authentication with user registration and login capabilities.

## API Endpoints

### Base URL: `/api/auth`

---

### 1. Register User

**Endpoint:** `POST /api/auth/register`

**Description:** Register a new user account

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `400` - User already exists or validation error
- `500` - Server error

---

### 2. Login User

**Endpoint:** `POST /api/auth/login`

**Description:** Login existing user

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `401` - Invalid email or password
- `500` - Server error

---

### 3. Get User Profile

**Endpoint:** `GET /api/auth/profile`

**Description:** Get current user's profile (requires authentication)

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com",
      "created_at": "2025-01-01T12:00:00.000Z"
    },
    "stats": {
      "totalTodos": 10,
      "completedTodos": 5
    }
  }
}
```

**Error Responses:**
- `401` - No token provided
- `403` - Invalid token
- `404` - User not found

---

### 4. Verify Token

**Endpoint:** `GET /api/auth/verify`

**Description:** Verify if token is still valid (requires authentication)

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Token is valid",
  "data": {
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com"
    }
  }
}
```

**Error Responses:**
- `401` - No token provided
- `403` - Invalid or expired token

---

## Protected Todo Endpoints

All todo endpoints now require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

### Example Request:

```bash
curl -X GET http://localhost:3000/api/todos \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## JWT Token

The JWT token contains:
- User ID
- Username
- Email
- Expiration time (default: 7 days)

**Token Format:**
```
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJqb2huZG9lIiwiZW1haWwiOiJqb2huQGV4YW1wbGUuY29tIiwiaWF0IjoxNjQxMjQwMDAwLCJleHAiOjE2NDE4NDQ4MDB9.abc123...
```

Store the token securely (localStorage in frontend) and include it in all authenticated requests.

---

## Demo Account

For testing purposes, the database includes a demo account:

**Email:** demo@example.com  
**Password:** password123

---

## Security Notes

1. **Never share your JWT_SECRET** - Keep it secure and change it in production
2. **HTTPS Only** - Always use HTTPS in production
3. **Token Storage** - Store tokens securely (localStorage or httpOnly cookies)
4. **Password Requirements** - Minimum 6 characters (adjust as needed)
5. **Rate Limiting** - Consider adding rate limiting for auth endpoints
6. **Token Refresh** - Implement token refresh for better security

---

## Error Handling

All authentication errors follow the standard format:

```json
{
  "success": false,
  "message": "Error message here",
  "error": "Detailed error (in development only)"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Resource created
- `400` - Bad request / Validation error
- `401` - Unauthorized / No token
- `403` - Forbidden / Invalid token
- `404` - Not found
- `500` - Server error

