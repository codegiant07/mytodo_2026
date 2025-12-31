# Backend

This directory contains the backend code for the Todo application.

## Structure

```
backend/
├── server.js              # Main server file
├── package.json           # Backend dependencies
├── config/
│   └── database.js        # Database configuration
├── controllers/
│   └── todoController.js  # Todo business logic
├── routes/
│   └── todoRoutes.js      # API routes
└── middleware/
    └── index.js           # Custom middleware
```

## Technology Stack

- Node.js
- Express.js
- MySQL (with mysql2)
- dotenv (environment configuration)

## Architecture

### MVC Pattern

**Models**: Database queries in controllers  
**Views**: Frontend (served as static files)  
**Controllers**: Business logic in `controllers/`  

### Key Components

1. **server.js**: Entry point, middleware setup, route mounting
2. **config/database.js**: MySQL connection pool and initialization
3. **controllers/todoController.js**: Business logic for CRUD operations
4. **routes/todoRoutes.js**: API route definitions
5. **middleware/index.js**: Custom middleware (logger, error handler)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get single todo |
| POST | `/api/todos` | Create todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |

## Environment Variables

Required in `.env` file (in root directory):

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=todo_db
DB_PORT=3306
```

## Running the Backend

```bash
cd backend
npm install
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Development

### Adding New Routes

1. Create controller in `controllers/`
2. Define routes in `routes/`
3. Mount routes in `server.js`

### Adding Middleware

1. Create middleware in `middleware/`
2. Apply in `server.js` or specific routes

