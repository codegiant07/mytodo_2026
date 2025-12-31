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

**Architecture:**
- 🏛️ MVC pattern (Model-View-Controller)
- 📦 Separated frontend and backend
- 🔄 Modular route and controller structure
- 🛡️ Custom middleware (logger, error handler)
- 🔌 MySQL connection pooling

**UI Features:**
- 🎨 Modern gradient design
- ✨ Smooth animations
- 📱 Responsive (mobile-friendly)
- ⌨️ Keyboard shortcuts

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Database
- **mysql2** - MySQL driver with Promises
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
```

**Important:** Update `DB_PASSWORD` with your actual MySQL password!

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

**Base URL:** `http://localhost:3000/api/todos`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/todos` | Get all todos | - |
| GET | `/api/todos/:id` | Get single todo | - |
| POST | `/api/todos` | Create new todo | `{ "title": "string" }` |
| PUT | `/api/todos/:id` | Update todo | `{ "title": "string", "completed": boolean }` |
| DELETE | `/api/todos/:id` | Delete todo | - |

### Example Requests:

**Create a todo:**
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Node.js"}'
```

**Get all todos:**
```bash
curl http://localhost:3000/api/todos
```

**Update a todo:**
```bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:3000/api/todos/1
```

## 📊 Database Schema

```sql
CREATE TABLE todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🏛️ Architecture Overview

### Backend (MVC Pattern)

**Routes** → **Controllers** → **Database**

1. **Routes** (`routes/todoRoutes.js`): Define API endpoints
2. **Controllers** (`controllers/todoController.js`): Business logic
3. **Database** (`config/database.js`): MySQL connection pool
4. **Middleware** (`middleware/index.js`): Logger, error handler

### Frontend (Static Files)

- Served by Express as static files
- Uses Fetch API to communicate with backend
- Vanilla JavaScript (no frameworks)

### Request Flow:

```
Browser → Frontend (HTML/CSS/JS)
   ↓
   ↓ Fetch API
   ↓
Express Server (backend/server.js)
   ↓
   ↓ Routes (todoRoutes.js)
   ↓
Controllers (todoController.js)
   ↓
   ↓ SQL Queries
   ↓
MySQL Database
```

## 📁 Folder Structure Details

### `/backend` - Server-side code
- **server.js**: Express app setup, middleware mounting
- **config/**: Configuration files (database connection)
- **routes/**: API route definitions
- **controllers/**: Business logic and database operations
- **middleware/**: Custom middleware functions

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

- ✅ Never commit `.env` file
- ✅ Use prepared statements (prevents SQL injection)
- ✅ Validate and sanitize inputs
- ✅ Use environment variables for sensitive data
- ✅ CORS configuration for API access
- ⚠️ Add authentication for production
- ⚠️ Add rate limiting for API endpoints

## 🚀 Future Enhancements

- [ ] Add user authentication (JWT)
- [ ] Add unit and integration tests
- [ ] Add API documentation (Swagger)
- [ ] Add data validation library (Joi/Yup)
- [ ] Add logging library (Winston/Morgan)
- [ ] Add tags/categories for todos
- [ ] Add due dates and priorities
- [ ] Add search functionality
- [ ] Create Docker containers
- [ ] Deploy to cloud (AWS/Heroku)

## 📚 Learning Resources

This project demonstrates:
- ✅ REST API design
- ✅ MVC architecture
- ✅ MySQL integration
- ✅ Express middleware
- ✅ Modular code structure
- ✅ Environment configuration
- ✅ Error handling
- ✅ Async/await patterns

## 📄 License

MIT

## 👨‍💻 Author

Built with ❤️ using Node.js, Express, and MySQL

---

**Happy Coding! 🎯**

For issues or questions, check the READMEs in `/backend` and `/frontend` folders.
