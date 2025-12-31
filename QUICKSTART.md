# Quick Start Guide - Todo App with Authentication

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Database
Create `.env` file in the root directory:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root1234
DB_NAME=todo_db
DB_PORT=3306
JWT_SECRET=my-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

### Step 3: Create Database
Either run the setup script:
```bash
./setup.sh
```

Or create manually using MySQL:
```bash
mysql -u root -p < schema.sql
```

### Step 4: Start Server
```bash
npm start
```

Open browser to: **http://localhost:3000**

---

## 🎯 Using the App

### 1. Register a New Account
- Open http://localhost:3000
- Click "Register here"
- Enter username, email, and password
- Click "Register"

### 2. Login
- Enter your email and password
- Click "Login"
- You'll be redirected to the todo app

### 3. Manage Todos
- Add new todos
- Mark as complete/incomplete
- Edit or delete todos
- Filter by All/Active/Completed

### 4. Logout
- Click the "Logout" button in the header
- Your session will end and you'll return to login screen

---

## 🧪 Test with Demo Account

**Email:** demo@example.com  
**Password:** password123

---

## 📡 API Testing

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "test123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'
```

Save the token from response!

### Create Todo (with auth)
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "My first authenticated todo"
  }'
```

### Get All Todos
```bash
curl http://localhost:3000/api/todos \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🔒 Security Features

✅ **Passwords are hashed** - Never stored in plain text  
✅ **JWT tokens** - Secure, stateless authentication  
✅ **Protected routes** - Authentication required for todos  
✅ **User isolation** - Users only see their own todos  
✅ **SQL injection protection** - Prepared statements used  

---

## 📁 Project Structure

```
RestAPI/
├── backend/               # Server code
│   ├── controllers/      # Business logic
│   │   ├── authController.js
│   │   └── todoController.js
│   ├── routes/           # API endpoints
│   │   ├── authRoutes.js
│   │   └── todoRoutes.js
│   ├── middleware/       # Auth & validation
│   │   ├── auth.js
│   │   └── index.js
│   └── server.js         # App entry point
│
└── frontend/             # Client code
    └── public/
        ├── index.html    # Login & Todo UI
        ├── css/
        │   └── style.css
        └── js/
            └── app.js    # Frontend logic

```

---

## 🛠️ Troubleshooting

### Can't connect to database?
1. Make sure MySQL is running
2. Check credentials in `.env`
3. Create database: `CREATE DATABASE todo_db;`

### Port 3000 already in use?
1. Change PORT in `.env`
2. Or kill process: `lsof -ti:3000 | xargs kill`

### Token errors?
1. Make sure JWT_SECRET is set in `.env`
2. Check token is included in Authorization header
3. Token expires after 7 days - login again

---

## 📖 Documentation

- **Full README**: [README.md](README.md)
- **Auth API Docs**: [backend/AUTH_API.md](backend/AUTH_API.md)
- **Backend Docs**: [backend/README.md](backend/README.md)
- **Frontend Docs**: [frontend/README.md](frontend/README.md)

---

## ✨ Features

- 🔐 User registration and login
- 🎫 JWT token authentication
- 👤 User-specific todos
- ✅ CRUD operations
- 🎨 Beautiful, responsive UI
- 📊 Real-time statistics
- 🔒 Secure password hashing
- 🛡️ Protected API endpoints

---

**Happy coding! 🎉**

