#!/bin/bash

# Todo App Database Setup Script

echo "🔧 Setting up Todo App Database..."
echo ""

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL first."
    echo ""
    echo "macOS: brew install mysql"
    echo "Ubuntu/Debian: sudo apt-get install mysql-server"
    echo "Windows: Download from https://dev.mysql.com/downloads/mysql/"
    exit 1
fi

echo "✅ MySQL is installed"
echo ""

# Prompt for MySQL credentials
read -p "Enter MySQL username [root]: " DB_USER
DB_USER=${DB_USER:-root}

read -sp "Enter MySQL password: " DB_PASSWORD
echo ""
echo ""

# Test MySQL connection
echo "🔌 Testing MySQL connection..."
mysql -u "$DB_USER" -p"$DB_PASSWORD" -e "SELECT 1;" &> /dev/null

if [ $? -ne 0 ]; then
    echo "❌ Failed to connect to MySQL. Please check your credentials."
    exit 1
fi

echo "✅ MySQL connection successful"
echo ""

# Create database and table
echo "📦 Creating database and table..."
mysql -u "$DB_USER" -p"$DB_PASSWORD" << EOF
CREATE DATABASE IF NOT EXISTS todo_db;
USE todo_db;

CREATE TABLE IF NOT EXISTS todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO todos (title, completed) VALUES
  ('Learn Node.js', false),
  ('Build REST API', false),
  ('Connect to MySQL Database', true)
ON DUPLICATE KEY UPDATE id=id;
EOF

if [ $? -eq 0 ]; then
    echo "✅ Database and table created successfully"
    echo ""
else
    echo "❌ Failed to create database"
    exit 1
fi

# Create .env file
echo "📝 Creating .env file..."
cat > .env << EOF
# Server Configuration
PORT=3000

# MySQL Database Configuration
DB_HOST=localhost
DB_USER=$DB_USER
DB_PASSWORD=$DB_PASSWORD
DB_NAME=todo_db
DB_PORT=3306
EOF

echo "✅ .env file created"
echo ""

echo "🎉 Setup complete!"
echo ""
echo "To start the server, run:"
echo "  npm start"
echo ""
echo "Then open your browser to:"
echo "  http://localhost:3000"
echo ""

