# Where Does req.user.id Come From? 🔍

## Complete Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    1. USER LOGS IN                               │
│  POST /api/auth/login                                           │
│  Body: { email: "user@example.com", password: "pass123" }      │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│           2. AUTH CONTROLLER (authController.js)                │
│                                                                  │
│  // Find user in database                                       │
│  const [users] = await pool.query(                              │
│    'SELECT id, username, email FROM users WHERE email = ?'      │
│  );                                                              │
│                                                                  │
│  const user = users[0];  // { id: 1, username: "demo", ... }   │
│                                                                  │
│  // CREATE JWT TOKEN with user.id                               │
│  const token = jwt.sign(                                        │
│    {                                                             │
│      id: user.id,          ← USER ID FROM DATABASE             │
│      username: user.username,                                   │
│      email: user.email                                          │
│    },                                                            │
│    JWT_SECRET,                                                  │
│    { expiresIn: '7d' }                                          │
│  );                                                              │
│                                                                  │
│  // Token is a signed string containing the user data           │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│              3. TOKEN SENT TO FRONTEND                           │
│                                                                  │
│  Response:                                                       │
│  {                                                               │
│    "success": true,                                              │
│    "data": {                                                     │
│      "user": { "id": 1, "username": "demo", ... },             │
│      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."         │
│    }                                                             │
│  }                                                               │
│                                                                  │
│  Frontend stores token in localStorage                           │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│         4. USER MAKES DELETE REQUEST (or any request)            │
│                                                                  │
│  DELETE /api/todos/5                                            │
│  Headers: {                                                      │
│    "Authorization": "Bearer eyJhbGciOiJIUzI1N..."               │
│  }                                                               │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│            5. REQUEST HITS AUTH MIDDLEWARE                       │
│               (middleware/auth.js)                               │
│                                                                  │
│  const authenticateToken = (req, res, next) => {                │
│    // Extract token from header                                 │
│    const authHeader = req.headers['authorization'];             │
│    const token = authHeader && authHeader.split(' ')[1];       │
│    // token = "eyJhbGciOiJIUzI1N..."                           │
│                                                                  │
│    // VERIFY AND DECODE TOKEN                                   │
│    jwt.verify(token, JWT_SECRET, (err, decoded) => {            │
│      if (err) {                                                  │
│        return res.status(403).json({                             │
│          message: 'Invalid or expired token'                     │
│        });                                                       │
│      }                                                           │
│                                                                  │
│      // DECODED TOKEN CONTAINS:                                 │
│      // {                                                        │
│      //   id: 1,                                                 │
│      //   username: "demo",                                      │
│      //   email: "demo@example.com",                            │
│      //   iat: 1704067200,  (issued at)                         │
│      //   exp: 1704153600   (expires at)                        │
│      // }                                                        │
│                                                                  │
│      // ADD USER INFO TO REQUEST OBJECT                         │
│      req.user = decoded;  ← THIS IS WHERE req.user COMES FROM! │
│      next();  // Continue to controller                         │
│    });                                                           │
│  };                                                              │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│          6. REQUEST REACHES DELETE CONTROLLER                    │
│            (controllers/todoController.js)                       │
│                                                                  │
│  const deleteTodo = async (req, res) => {                       │
│    const id = parseInt(req.params.id);  // 5                    │
│    const userId = req.user.id;  ← EXTRACTED FROM JWT TOKEN!    │
│    //            ^^^^^^^^                                        │
│    //            This came from middleware!                      │
│    //            req.user = { id: 1, username: "demo", ... }    │
│                                                                  │
│    // Check if todo exists AND belongs to this user             │
│    const [existing] = await pool.query(                         │
│      'SELECT * FROM todos WHERE id = ? AND user_id = ?',        │
│      [id, userId]  // [5, 1]                                    │
│    );                                                            │
│                                                                  │
│    if (existing.length === 0) {                                 │
│      return res.status(404).json({                              │
│        message: 'Todo not found'                                │
│      });                                                         │
│    }                                                             │
│                                                                  │
│    // Delete the todo                                           │
│    await pool.query(                                            │
│      'DELETE FROM todos WHERE id = ? AND user_id = ?',          │
│      [id, userId]  // [5, 1]                                    │
│    );                                                            │
│                                                                  │
│    res.json({                                                    │
│      success: true,                                              │
│      message: 'Todo deleted successfully'                       │
│    });                                                           │
│  };                                                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📝 Step-by-Step Breakdown

### Step 1: User Logs In
**File:** `backend/controllers/authController.js`

```javascript
// Line 82-99
const user = users[0];  // Get user from database

// CREATE JWT TOKEN - This is where user.id is encoded!
const token = jwt.sign(
  { 
    id: user.id,          // ← USER ID (e.g., 1)
    username: user.username,
    email: user.email 
  },
  JWT_SECRET,
  { expiresIn: JWT_EXPIRES_IN }
);
```

**What happens:**
- User's ID from database is encoded into JWT token
- Token is a signed, encrypted string containing user data

---

### Step 2: Frontend Stores Token
**File:** `frontend/public/js/app.js`

```javascript
// Line 139-144
if (data.success) {
    authToken = data.data.token;
    currentUser = data.data.user;
    
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
}
```

---

### Step 3: Frontend Sends Token with Requests
**File:** `frontend/public/js/app.js`

```javascript
// Line 225-238
async function apiRequest(url, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
        //                                   ↑
        //                          Token sent here!
    }
    
    const response = await fetch(url, {
        ...options,
        headers
    });
    
    return response;
}
```

---

### Step 4: Auth Middleware Extracts User Info
**File:** `backend/middleware/auth.js`

```javascript
// Line 6-33
const authenticateToken = (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Extract after "Bearer "
    
    if (!token) {
      return res.status(401).json({
        message: 'Access denied. No token provided.'
      });
    }
    
    // VERIFY AND DECODE TOKEN
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          message: 'Invalid or expired token'
        });
      }
      
      // decoded = { id: 1, username: "demo", email: "demo@...", iat: ..., exp: ... }
      
      // ADD USER TO REQUEST OBJECT ← THIS IS THE KEY!
      req.user = decoded;
      //         ↑
      //         This now contains { id: 1, username: "demo", email: "..." }
      
      next();  // Continue to controller
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to authenticate token'
    });
  }
};
```

**What happens:**
1. Extract token from `Authorization: Bearer TOKEN` header
2. Verify token signature (ensure it's not tampered)
3. Decode token to get original data
4. **Add decoded data to `req.user`**
5. Call `next()` to proceed to controller

---

### Step 5: Controller Uses req.user.id
**File:** `backend/controllers/todoController.js`

```javascript
// Line 172-194
const deleteTodo = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;  // ← From middleware!
    //            ^^^^^^^^
    //            req.user was set by authenticateToken middleware
    //            req.user = { id: 1, username: "demo", email: "..." }
    
    // Check if todo exists AND belongs to user
    const [existing] = await pool.query(
      'SELECT * FROM todos WHERE id = ? AND user_id = ?',
      [id, userId]  // Use userId to ensure ownership
    );
    
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }
    
    await pool.query(
      'DELETE FROM todos WHERE id = ? AND user_id = ?',
      [id, userId]  // Delete only if owned by this user
    );
    
    res.json({
      success: true,
      data: existing[0],
      message: 'Todo deleted successfully'
    });
  }
}
```

---

## 🔐 JWT Token Anatomy

When decoded, a JWT token looks like this:

### Token String (what's sent):
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJkZW1vIiwiZW1haWwiOiJkZW1vQGV4YW1wbGUuY29tIiwiaWF0IjoxNzA0MDY3MjAwLCJleHAiOjE3MDQxNTM2MDB9.Xfh8n_JkL3mP9qR2sT5vW7xY8zA0B
```

### Token Parts (separated by dots):

**Part 1 - Header:**
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

**Part 2 - Payload (THIS IS WHAT BECOMES req.user):**
```json
{
  "id": 1,                           ← req.user.id
  "username": "demo",                ← req.user.username
  "email": "demo@example.com",       ← req.user.email
  "iat": 1704067200,                 ← issued at timestamp
  "exp": 1704153600                  ← expiration timestamp
}
```

**Part 3 - Signature:**
- Cryptographic signature to verify token hasn't been tampered with

---

## 🎯 Summary

**Question:** Where does `req.user.id` come from?

**Answer:**

1. **Database** → User's ID is fetched from `users` table during login
2. **JWT Creation** → ID is encoded into JWT token payload
3. **Token Storage** → Frontend stores token in localStorage
4. **Request Header** → Token sent as `Authorization: Bearer TOKEN`
5. **Middleware** → `authenticateToken` decodes token and sets `req.user`
6. **Controller** → Accesses `req.user.id` from middleware

**Path:**
```
Database (users.id)
    ↓
JWT Token Payload ({ id: 1, ... })
    ↓
Request Header (Authorization: Bearer TOKEN)
    ↓
Middleware Decode (jwt.verify)
    ↓
req.user = decoded ({ id: 1, ... })
    ↓
Controller Access (req.user.id)
```

---

## 🔍 How to Debug

### 1. Check Token in Middleware
```javascript
// In middleware/auth.js
jwt.verify(token, JWT_SECRET, (err, decoded) => {
  console.log('Decoded token:', decoded);  // See what's in the token
  req.user = decoded;
  next();
});
```

### 2. Check req.user in Controller
```javascript
// In any controller
console.log('req.user:', req.user);
console.log('req.user.id:', req.user.id);
```

### 3. Decode Token Manually
Visit https://jwt.io and paste your token to see the payload!

---

## ✅ Key Takeaways

1. **`req.user.id`** is the user's database ID
2. It comes from the **JWT token** payload
3. The **middleware** extracts it and adds it to `req.user`
4. Every **protected route** has access to `req.user.id`
5. This is how we know **which user is making the request**

