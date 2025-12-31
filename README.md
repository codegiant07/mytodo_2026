# Todo App - Node.js REST API with MySQL

A full-stack todo application with **separate frontend and backend** architecture. Built with Node.js, Express, MySQL, and vanilla JavaScript following MVC pattern and best practices.

## 🏗️ Project Structure

```
RestAPI/
├── backend/                    # Backend API
│   ├── server.js              # Express server entry point
│   ├── package.json           # Backend dependencies
│   ├── config/
│   │   └── database.js        # MySQL connection config
│   ├── controllers/
│   │   └── todoController.js  # Business logic
│   ├── routes/
│   │   └── todoRoutes.js      # API route definitions
│   └── middleware/
│       └── index.js           # Custom middleware
│
├── frontend/                   # Frontend application
│   ├── package.json           # Frontend config
│   └── public/
│       ├── index.html         # Main HTML
│       ├── css/
│       │   └── style.css      # Styles
│       └── js/
│           └── app.js         # Frontend logic
│
├── .env                       # Environment variables
├── .env.example              # Example env config
├── schema.sql                # Database schema
├── setup.sh                  # Database setup script
├── package.json              # Root package file
└── README.md                 # This file
```

## ✨ Features

**Core Features:**
- ✅ Create, read, update, delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Filter todos (All, Active, Completed)
- ✅ Real-time statistics
- ✅ Persistent MySQL database storage
- ✅ RESTful API architecture
- 🔐 **User authentication with JWT**
- 👤 **User-specific todos**
- 🔒 **Protected API endpoints**

**Architecture:**
- 🏛️ MVC pattern (Model-View-Controller)
- 📦 Separated frontend and backend
- 🔄 Modular route and controller structure
- 🛡️ Custom middleware (logger, error handler, auth)
- 🔌 MySQL connection pooling
- 🎫 JWT token-based authentication

**UI Features:**
- 🎨 Modern gradient design
- ✨ Smooth animations
- 📱 Responsive (mobile-friendly)
- ⌨️ Keyboard shortcuts
- 🔐 Login/Register interface

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Database
- **mysql2** - MySQL driver with Promises
- **JWT (jsonwebtoken)** - Authentication tokens
- **bcryptjs** - Password hashing
- **dotenv** - Environment configuration
- **cors** - CORS middleware
- **body-parser** - Request parsing

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with animations
- **JavaScript (ES6+)** - Frontend logic
- **Fetch API** - HTTP requests

## 📋 Prerequisites

1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/

2. **MySQL Server** (v5.7 or higher)
   - macOS: `brew install mysql`
   - Windows: https://dev.mysql.com/downloads/mysql/
   - Linux: `sudo apt-get install mysql-server`

## 🚀 Installation

### 1. Clone or navigate to the project:
```bash
cd /Users/rajesh2.chouhan/RestAPI
```

### 2. Install dependencies:
```bash
# Install backend dependencies
cd backend
npm install
cd ..
```

### 3. Set up MySQL Database:

**Option A: Automated Setup (Recommended)**
```bash
./setup.sh
```

**Option B: Manual Setup**
```bash
# Login to MySQL
mysql -u root -p

# Run schema file
source schema.sql
```

### 4. Configure Environment:

Create `.env` file in the **root directory**:

```env
# Server Configuration
PORT=3000

# MySQL Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=todo_db
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your-secret-key-change-this-in-production-use-long-random-string
JWT_EXPIRES_IN=7d
```

**Important:** 
- Update `DB_PASSWORD` with your actual MySQL password!
- Change `JWT_SECRET` to a long, random string in production!

## 🎯 Running the Application

### Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

### Open in browser:
```
http://localhost:3000
```

You should see:
```
✅ Database connected successfully!
✅ Database tables initialized!
🚀 Todo API server is running on http://localhost:3000
📊 Database: todo_db
🔌 MySQL: localhost:3306
📁 Backend: /backend
🎨 Frontend: /frontend
```

## 📡 API Endpoints

### Authentication Endpoints

**Base URL:** `http://localhost:3000/api/auth`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| GET | `/auth/profile` | Get user profile | Yes |
| GET | `/auth/verify` | Verify token | Yes |

### Todo Endpoints

**Base URL:** `http://localhost:3000/api/todos`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/todos` | Get all user's todos | Yes |
| GET | `/todos/:id` | Get single todo | Yes |
| POST | `/todos` | Create new todo | Yes |
| PUT | `/todos/:id` | Update todo | Yes |
| DELETE | `/todos/:id` | Delete todo | Yes |

> **Note:** All todo endpoints require JWT authentication token in the Authorization header.

### Example Requests:

**Register a user:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "john", "email": "john@example.com", "password": "password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "password123"}'
```

Response will include a JWT token:
```json
{
  "success": true,
  "data": {
    "user": { "id": 1, "username": "john", "email": "john@example.com" },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Create a todo (with authentication):**
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title": "Learn Node.js"}'
```

**Get all todos (with authentication):**
```bash
curl http://localhost:3000/api/todos \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Update a todo:**
```bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"completed": true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:3000/api/todos/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

> **Demo Account:**  
> Email: `demo@example.com`  
> Password: `password123`

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
);
```

### Todos Table
```sql
CREATE TABLE todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
);
```

**Relationships:**
- One user can have many todos (One-to-Many)
- Todos are deleted when user is deleted (CASCADE)

## 🏛️ Architecture Overview

### Backend (MVC Pattern)

**Routes** → **Auth Middleware** → **Controllers** → **Database**

1. **Routes** (`routes/*.js`): Define API endpoints
2. **Middleware** (`middleware/auth.js`): Verify JWT tokens
3. **Controllers** (`controllers/*.js`): Business logic
4. **Database** (`config/database.js`): MySQL connection pool

### Frontend (Static Files)

- Served by Express as static files
- Uses Fetch API to communicate with backend
- Vanilla JavaScript (no frameworks)

### Request Flow:

```
Browser → Frontend (HTML/CSS/JS)
   ↓
   ↓ Fetch API (with JWT token)
   ↓
Express Server (backend/server.js)
   ↓
   ↓ Auth Middleware (verify JWT)
   ↓
Routes (todoRoutes.js / authRoutes.js)
   ↓
Controllers (todoController.js / authController.js)
   ↓
   ↓ SQL Queries
   ↓
MySQL Database (users + todos tables)
```

## 📁 Folder Structure Details

### `/backend` - Server-side code
- **server.js**: Express app setup, middleware mounting
- **config/**: Configuration files (database connection)
- **routes/**: API route definitions (auth + todo routes)
- **controllers/**: Business logic and database operations
- **middleware/**: Custom middleware (auth, logger, error handler)

### `/frontend` - Client-side code
- **public/**: Static files served to browser
- **css/**: Stylesheets
- **js/**: Frontend JavaScript

## 🔧 Development

### Adding New Features:

**Backend:**
1. Add controller function in `backend/controllers/`
2. Define route in `backend/routes/`
3. Mount route in `backend/server.js`

**Frontend:**
1. Modify HTML in `frontend/public/index.html`
2. Add styles in `frontend/public/css/style.css`
3. Add logic in `frontend/public/js/app.js`

### Running in Development Mode:

```bash
# Backend with auto-reload
cd backend
npm run dev
```

## 🐛 Troubleshooting

### Database Connection Issues:

1. **"Database connection failed"**
   - Check MySQL is running: `mysql.server start`
   - Verify credentials in `.env`
   - Test connection: `mysql -u root -p`

2. **"Access denied"**
   - Update `DB_PASSWORD` in `.env`
   - Check MySQL user permissions

3. **"Unknown database"**
   - Run `./setup.sh` or `source schema.sql`

4. **Port already in use**
   - Change `PORT` in `.env`
   - Kill process: `lsof -ti:3000 | xargs kill`

### Check MySQL Status:
```bash
# macOS
mysql.server status

# Linux
sudo service mysql status
```

## 📝 Scripts

```bash
npm start          # Start production server
npm run dev        # Start with nodemon (auto-reload)
npm run install-all # Install all dependencies
npm run setup-db   # Run database setup script
```

## 🔒 Security Best Practices

- ✅ **Passwords hashed** with bcrypt (salt rounds: 10)
- ✅ **JWT tokens** for stateless authentication  
- ✅ **Prepared statements** prevent SQL injection
- ✅ **Input validation** and sanitization
- ✅ **Environment variables** for sensitive data
- ✅ **CORS configuration** for API access
- ✅ **User isolation** - users can only access their own todos
- ⚠️ **Add HTTPS** in production
- ⚠️ **Add rate limiting** for auth endpoints
- ⚠️ **Add refresh tokens** for better security
- ⚠️ **Set secure JWT_SECRET** (long random string)

## 🚀 Future Enhancements

- [ ] Add refresh token mechanism
- [ ] Add password reset functionality
- [ ] Add email verification
- [ ] Add OAuth (Google, GitHub login)
- [ ] Add unit and integration tests
- [ ] Add API documentation (Swagger)
- [ ] Add data validation library (Joi/Yup)
- [ ] Add logging library (Winston/Morgan)
- [ ] Add tags/categories for todos
- [ ] Add due dates and priorities
- [ ] Add search functionality
- [ ] Add pagination for large todo lists
- [ ] Create Docker containers
- [ ] Deploy to cloud (AWS/Heroku)

## 📚 Learning Resources

This project demonstrates:
- ✅ REST API design
- ✅ MVC architecture
- ✅ MySQL integration with relationships
- ✅ **JWT authentication**
- ✅ **Password hashing with bcrypt**
- ✅ **Protected routes and middleware**
- ✅ Express middleware
- ✅ Modular code structure
- ✅ Environment configuration
- ✅ Error handling
- ✅ Async/await patterns
- ✅ **User session management**
- ✅ **Token-based security**

## 📖 Additional Documentation

- [Authentication API Documentation](backend/AUTH_API.md) - Detailed auth endpoints
- [Backend README](backend/README.md) - Backend architecture details
- [Frontend README](frontend/README.md) - Frontend implementation details

## 📄 License

MIT

## 👨‍💻 Author

Built with ❤️ using Node.js, Express, and MySQL

---

**Happy Coding! 🎯**

For issues or questions, check the READMEs in `/backend` and `/frontend` folders.
