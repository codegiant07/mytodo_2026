#!/bin/bash

# Migration script to add user_id to todos table

echo "🔧 Starting database migration..."
echo ""

DB_USER="root"
DB_PASSWORD="root1234"
DB_NAME="todo_db"

echo "Step 1: Creating users table..."
/usr/local/mysql/bin/mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME << 'EOF'
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
);
EOF

echo "✅ Users table created"
echo ""

echo "Step 2: Adding user_id column to todos table..."
/usr/local/mysql/bin/mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME << 'EOF'
ALTER TABLE todos ADD COLUMN user_id INT NULL;
EOF

echo "✅ user_id column added"
echo ""

echo "Step 3: Creating demo user..."
/usr/local/mysql/bin/mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME << 'EOF'
INSERT INTO users (username, email, password) VALUES
  ('demo', 'demo@example.com', '$2a$10$8K1p/a0dL3LczsXH.F0EuOvKJL.mGJfPavNjJTfGJCcTLhO0hDPDu')
ON DUPLICATE KEY UPDATE id=id;
EOF

echo "✅ Demo user created (email: demo@example.com, password: password123)"
echo ""

echo "Step 4: Updating existing todos to belong to demo user..."
/usr/local/mysql/bin/mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME << 'EOF'
UPDATE todos SET user_id = 1 WHERE user_id IS NULL;
EOF

echo "✅ Existing todos assigned to demo user"
echo ""

echo "Step 5: Making user_id required..."
/usr/local/mysql/bin/mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME << 'EOF'
ALTER TABLE todos MODIFY user_id INT NOT NULL;
EOF

echo "✅ user_id is now required"
echo ""

echo "Step 6: Adding foreign key constraint..."
/usr/local/mysql/bin/mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME << 'EOF'
ALTER TABLE todos
ADD CONSTRAINT fk_todos_user_id
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
EOF

echo "✅ Foreign key constraint added"
echo ""

echo "Step 7: Adding index on user_id..."
/usr/local/mysql/bin/mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME << 'EOF'
CREATE INDEX idx_user_id ON todos(user_id);
EOF

echo "✅ Index added"
echo ""

echo "🎉 Migration completed successfully!"
echo ""
echo "Verifying the changes..."
/usr/local/mysql/bin/mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME -e "DESCRIBE todos;"
echo ""
echo "Users table:"
/usr/local/mysql/bin/mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME -e "DESCRIBE users;"
echo ""
echo "✅ All done! You can now start your server."

