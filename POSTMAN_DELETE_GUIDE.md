# DELETE Todo - Postman Guide

## 📬 Complete Postman Request

### Step 1: Get Your Token First

**Login Request:**
- **Method:** POST
- **URL:** `http://localhost:3000/api/auth/login`
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "email": "demo@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "username": "demo",
      "email": "demo@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJkZW1vIiwiZW1haWwiOiJkZW1vQGV4YW1wbGUuY29tIiwiaWF0IjoxNzA0MDY3MjAwLCJleHAiOjE3MDQxNTM2MDB9.abc123xyz..."
  }
}
```

**Copy the token from the response!**

---

### Step 2: Delete a Todo

**Request:**
- **Method:** `DELETE`
- **URL:** `http://localhost:3000/api/todos/5`
  - Replace `5` with the actual todo ID

**Headers:**
```
Key                 | Value
--------------------|------------------------------------------
Authorization       | Bearer YOUR_TOKEN_HERE
```

**Important:** 
- Include "Bearer " before the token (note the space!)
- No body needed for DELETE request

**Example:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJkZW1vIiwiZW1haWwiOiJkZW1vQGV4YW1wbGUuY29tIiwiaWF0IjoxNzA0MDY3MjAwLCJleHAiOjE3MDQxNTM2MDB9.abc123xyz...
```

---

### Success Response (200 OK):

```json
{
  "success": true,
  "data": {
    "id": 5,
    "user_id": 1,
    "title": "Deleted todo title",
    "completed": false,
    "created_at": "2025-01-01T12:00:00.000Z",
    "updated_at": "2025-01-01T12:00:00.000Z"
  },
  "message": "Todo deleted successfully"
}
```

---

### Error Responses:

**401 Unauthorized (No Token):**
```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

**403 Forbidden (Invalid Token):**
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

**404 Not Found (Todo doesn't exist or not yours):**
```json
{
  "success": false,
  "message": "Todo not found"
}
```

---

## 📸 Postman Screenshots Instructions

### Setting Headers Tab:
1. Click on "Headers" tab below the URL
2. Add new header:
   - Key: `Authorization`
   - Value: `Bearer <paste_your_token_here>`
3. Make sure it's checked/enabled

### Setting URL:
```
DELETE http://localhost:3000/api/todos/5
```

### Body Tab:
- Select "none" (no body needed for DELETE)

---

## 🧪 Testing Different Scenarios

### Scenario 1: Delete Your Own Todo ✅
```
DELETE /api/todos/5
Authorization: Bearer <your_token>

Response: 200 OK - Todo deleted
```

### Scenario 2: Delete Another User's Todo ❌
```
DELETE /api/todos/10  (belongs to another user)
Authorization: Bearer <your_token>

Response: 404 Not Found - "Todo not found"
```

### Scenario 3: No Token ❌
```
DELETE /api/todos/5
(no Authorization header)

Response: 401 Unauthorized
```

### Scenario 4: Invalid Token ❌
```
DELETE /api/todos/5
Authorization: Bearer invalid_token_here

Response: 403 Forbidden
```

---

## 🔄 Complete Flow in Postman

### Step-by-Step Testing:

1. **Login** → Copy token
2. **Get all todos** → Note down todo IDs
3. **Delete a todo** → Use one of your todo IDs
4. **Get all todos again** → Verify todo is deleted

### Collection Example:

**Request 1: Login**
```
POST http://localhost:3000/api/auth/login
Body: {"email":"demo@example.com","password":"password123"}
```

**Request 2: Get Todos**
```
GET http://localhost:3000/api/todos
Headers: Authorization: Bearer {{token}}
```

**Request 3: Delete Todo**
```
DELETE http://localhost:3000/api/todos/5
Headers: Authorization: Bearer {{token}}
```

**Request 4: Verify Deletion**
```
GET http://localhost:3000/api/todos
Headers: Authorization: Bearer {{token}}
```

---

## 💡 Pro Tips for Postman

### 1. Use Environment Variables
Create an environment variable for the token:
- Variable: `auth_token`
- Initial Value: (paste token after login)
- Use in requests: `Bearer {{auth_token}}`

### 2. Use Collection Variables
Set token automatically from login response:
```javascript
// In Tests tab of login request:
var jsonData = pm.response.json();
pm.environment.set("auth_token", jsonData.data.token);
```

### 3. Pre-request Script (Optional)
Automatically add Bearer prefix:
```javascript
pm.request.headers.add({
    key: 'Authorization',
    value: 'Bearer ' + pm.environment.get('auth_token')
});
```

---

## 🌐 cURL Alternative

If you prefer command line:

```bash
# Login and get token
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"password123"}' \
  | grep -o '"token":"[^"]*' | sed 's/"token":"//')

# Delete todo
curl -X DELETE http://localhost:3000/api/todos/5 \
  -H "Authorization: Bearer $TOKEN"
```

