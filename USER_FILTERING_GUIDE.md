# User-Based Todo Filtering - Implementation Guide

## ✅ Complete Implementation

Your todo app now correctly filters todos based on the logged-in user. Here's how it works:

---

## 🔑 How User Authentication & Filtering Works

### 1. User Login Flow

```
User logs in
    ↓
Server generates JWT token containing:
{
  id: 1,              ← User's database ID
  username: "john",
  email: "john@example.com"
}
    ↓
Token sent to frontend
    ↓
Stored in localStorage
```

### 2. Making Authenticated Requests

```
Frontend makes request: GET /api/todos
    ↓
Includes header: Authorization: Bearer <token>
    ↓
Auth middleware decodes token
    ↓
Extracts user info → req.user = { id: 1, username: "john", ... }
    ↓
Controller uses req.user.id to filter data
```

---

## 📝 All User-Based Queries

### 1. Get All Todos (User-Specific)

**Endpoint:** `GET /api/todos`

**Code:**
```javascript
const getAllTodos = async (req, res) => {
  try {
    const userId = req.user.id;  // Extract from JWT token
    
    const [rows] = await pool.query(
      'SELECT * FROM todos WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    // Error handling...
  }
};
```

**SQL Query:**
```sql
SELECT * FROM todos 
WHERE user_id = 1 
ORDER BY created_at DESC
```

**What it does:**
- Gets ONLY the logged-in user's todos
- Returns empty array if user has no todos
- Orders by newest first

---

### 2. Get Single Todo (User-Specific)

**Endpoint:** `GET /api/todos/:id`

**Code:**
```javascript
const getTodoById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    
    const [rows] = await pool.query(
      'SELECT * FROM todos WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }
    
    res.json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    // Error handling...
  }
};
```

**SQL Query:**
```sql
SELECT * FROM todos 
WHERE id = 5 AND user_id = 1
```

**What it does:**
- Gets a specific todo IF it belongs to the user
- Returns 404 if todo doesn't exist OR belongs to another user
- Security: User cannot access other users' todos

---

### 3. Create Todo (User-Associated)

**Endpoint:** `POST /api/todos`

**Code:**
```javascript
const createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    const userId = req.user.id;  // Get user from token
    
    const [result] = await pool.query(
      'INSERT INTO todos (user_id, title, completed) VALUES (?, ?, ?)',
      [userId, title.trim(), false]
    );
    
    // Return newly created todo...
  } catch (error) {
    // Error handling...
  }
};
```

**SQL Query:**
```sql
INSERT INTO todos (user_id, title, completed) 
VALUES (1, 'Learn Node.js', false)
```

**What it does:**
- Creates a new todo
- Automatically associates it with the logged-in user
- user_id = req.user.id (from JWT token)

---

### 4. Update Todo (User-Owned Only)

**Endpoint:** `PUT /api/todos/:id`

**Code:**
```javascript
const updateTodo = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    const { title, completed } = req.body;
    
    // Check if todo exists AND belongs to user
    const [existing] = await pool.query(
      'SELECT * FROM todos WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }
    
    // Update the todo...
    await pool.query(
      'UPDATE todos SET title = ?, completed = ? WHERE id = ? AND user_id = ?',
      [title, completed, id, userId]
    );
    
    // Return updated todo...
  } catch (error) {
    // Error handling...
  }
};
```

**SQL Queries:**
```sql
-- Check ownership
SELECT * FROM todos WHERE id = 5 AND user_id = 1

-- Update only if owned
UPDATE todos 
SET title = 'Updated title', completed = true 
WHERE id = 5 AND user_id = 1
```

**What it does:**
- First checks if todo belongs to user
- Only updates if user owns the todo
- Returns 404 if todo doesn't exist or belongs to another user

---

### 5. Delete Todo (User-Owned Only)

**Endpoint:** `DELETE /api/todos/:id`

**Code:**
```javascript
const deleteTodo = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    
    // Check if todo exists AND belongs to user
    const [existing] = await pool.query(
      'SELECT * FROM todos WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }
    
    await pool.query(
      'DELETE FROM todos WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    
    res.json({
      success: true,
      data: existing[0],
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    // Error handling...
  }
};
```

**SQL Queries:**
```sql
-- Check ownership
SELECT * FROM todos WHERE id = 5 AND user_id = 1

-- Delete only if owned
DELETE FROM todos WHERE id = 5 AND user_id = 1
```

**What it does:**
- First checks if todo belongs to user
- Only deletes if user owns the todo
- Returns 404 if todo doesn't exist or belongs to another user

---

## 🔒 Security Features

### 1. Token-Based Authentication
- Every request must include JWT token
- Token contains user ID
- Token verified by middleware before reaching controller

### 2. User Isolation
- Users can ONLY see their own todos
- Users can ONLY modify their own todos
- Users can ONLY delete their own todos

### 3. Database Constraints
```sql
-- Foreign key ensures referential integrity
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE

-- Index for fast queries
INDEX idx_user_id ON todos(user_id)
```

---

## 📊 Example Scenarios

### Scenario 1: Two Users with Separate Todos

**User 1 (id=1):**
```sql
SELECT * FROM todos WHERE user_id = 1
```
Returns:
```json
[
  { "id": 1, "user_id": 1, "title": "User 1 Todo 1" },
  { "id": 2, "user_id": 1, "title": "User 1 Todo 2" }
]
```

**User 2 (id=2):**
```sql
SELECT * FROM todos WHERE user_id = 2
```
Returns:
```json
[
  { "id": 3, "user_id": 2, "title": "User 2 Todo 1" },
  { "id": 4, "user_id": 2, "title": "User 2 Todo 2" }
]
```

**Result:** Complete isolation between users!

---

### Scenario 2: User Tries to Access Another User's Todo

**User 1 tries:** `GET /api/todos/3` (belongs to User 2)

**Query:**
```sql
SELECT * FROM todos WHERE id = 3 AND user_id = 1
```

**Result:** Empty array → Returns 404 "Todo not found"

**Security:** User 1 cannot access User 2's todo!

---

## 🧪 Testing User-Based Filtering

### Test 1: Create two users and verify isolation

```bash
# User 1 - Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"user1","email":"user1@test.com","password":"pass123"}'

# Save token1 from response

# User 2 - Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"user2","email":"user2@test.com","password":"pass123"}'

# Save token2 from response

# User 1 creates todos
curl -X POST http://localhost:3000/api/todos \
  -H "Authorization: Bearer TOKEN1" \
  -H "Content-Type: application/json" \
  -d '{"title":"User 1 Todo"}'

# User 2 creates todos
curl -X POST http://localhost:3000/api/todos \
  -H "Authorization: Bearer TOKEN2" \
  -H "Content-Type: application/json" \
  -d '{"title":"User 2 Todo"}'

# User 1 gets todos (should only see User 1's todos)
curl http://localhost:3000/api/todos \
  -H "Authorization: Bearer TOKEN1"

# User 2 gets todos (should only see User 2's todos)
curl http://localhost:3000/api/todos \
  -H "Authorization: Bearer TOKEN2"
```

---

## ✅ Summary

**Your implementation now correctly:**

1. ✅ Filters todos by logged-in user ID
2. ✅ Creates todos associated with user
3. ✅ Prevents users from accessing other users' todos
4. ✅ Prevents users from modifying other users' todos
5. ✅ Uses JWT tokens for authentication
6. ✅ Enforces database constraints (foreign keys)
7. ✅ Provides complete user isolation

**Database Relationship:**
```
users.id (1) ←→ (many) todos.user_id
```

**All queries use:**
```sql
WHERE user_id = ?
```

Where `?` = `req.user.id` (from JWT token)

---

## 🚀 Ready to Use!

Your app is production-ready with proper user-based filtering! 

Start the server and test it:
```bash
npm start
```

Then visit: `http://localhost:3000`

