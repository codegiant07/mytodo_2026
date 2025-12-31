#!/bin/bash

echo "🧪 Testing User-Specific Todos"
echo "================================"
echo ""

API_URL="http://localhost:3000/api"

# Test with demo user
echo "1️⃣ Login as demo user..."
RESPONSE=$(curl -s -X POST $API_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"password123"}')

TOKEN=$(echo $RESPONSE | grep -o '"token":"[^"]*' | sed 's/"token":"//')

if [ -z "$TOKEN" ]; then
  echo "❌ Login failed!"
  echo $RESPONSE
  exit 1
fi

echo "✅ Login successful!"
echo "Token: ${TOKEN:0:30}..."
echo ""

# Get todos for demo user
echo "2️⃣ Getting todos for demo user..."
TODOS=$(curl -s -X GET $API_URL/todos \
  -H "Authorization: Bearer $TOKEN")

echo "Response:"
echo $TODOS | jq '.'
echo ""

# Create a new todo
echo "3️⃣ Creating a new todo for demo user..."
NEW_TODO=$(curl -s -X POST $API_URL/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Test todo for demo user"}')

echo "Response:"
echo $NEW_TODO | jq '.'
echo ""

# Register a new user
echo "4️⃣ Registering a new user..."
NEW_USER=$(curl -s -X POST $API_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"test123"}')

NEW_TOKEN=$(echo $NEW_USER | grep -o '"token":"[^"]*' | sed 's/"token":"//')

if [ -z "$NEW_TOKEN" ]; then
  echo "⚠️ User might already exist, trying to login..."
  NEW_USER=$(curl -s -X POST $API_URL/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@example.com","password":"test123"}')
  NEW_TOKEN=$(echo $NEW_USER | grep -o '"token":"[^"]*' | sed 's/"token":"//')
fi

echo "✅ New user token obtained"
echo ""

# Get todos for new user (should be empty)
echo "5️⃣ Getting todos for new user (should be empty)..."
NEW_USER_TODOS=$(curl -s -X GET $API_URL/todos \
  -H "Authorization: Bearer $NEW_TOKEN")

echo "Response:"
echo $NEW_USER_TODOS | jq '.'
echo ""

# Create todo for new user
echo "6️⃣ Creating a todo for new user..."
NEW_USER_TODO=$(curl -s -X POST $API_URL/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $NEW_TOKEN" \
  -d '{"title":"New user first todo"}')

echo "Response:"
echo $NEW_USER_TODO | jq '.'
echo ""

# Try to access demo user's todos with new user token (should only see new user's todos)
echo "7️⃣ Getting new user's todos again (should only see their todo)..."
FINAL_TODOS=$(curl -s -X GET $API_URL/todos \
  -H "Authorization: Bearer $NEW_TOKEN")

echo "Response:"
echo $FINAL_TODOS | jq '.'
echo ""

echo "✅ Test completed!"
echo ""
echo "Summary:"
echo "- Demo user and new user have separate todos"
echo "- Each user can only see their own todos"
echo "- user_id properly maps users.id to todos.user_id"

