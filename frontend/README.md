# Frontend

This directory contains the frontend code for the Todo application.

## Structure

```
frontend/
└── public/
    ├── index.html       # Main HTML file
    ├── css/
    │   └── style.css    # Styles
    └── js/
        └── app.js       # Frontend JavaScript
```

## Technology Stack

- HTML5
- CSS3 (Modern gradients and animations)
- Vanilla JavaScript (ES6+)
- Fetch API for HTTP requests

## Features

- Responsive design
- Modern UI with gradients
- Smooth animations
- Filter functionality (All, Active, Completed)
- Real-time statistics
- Inline editing
- Keyboard shortcuts

## How It Works

The frontend is served as static files by the Express backend server. It communicates with the backend through the REST API endpoints at `/api/todos`.

## Development

To modify the frontend:
1. Edit files in `frontend/public/`
2. Refresh your browser (no build step needed)
3. Changes are immediately visible

## API Integration

The frontend connects to the backend API:
- Base URL: `/api/todos`
- All CRUD operations use Fetch API
- Response handling with async/await

