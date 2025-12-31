-- First, create the users table if it doesn't exist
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

-- Check if user_id column exists, if not add it
ALTER TABLE todos 
ADD COLUMN IF NOT EXISTS user_id INT;

-- Add foreign key constraint
ALTER TABLE todos
ADD CONSTRAINT fk_todos_user_id
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- Add index on user_id for better performance
CREATE INDEX IF NOT EXISTS idx_user_id ON todos(user_id);

-- Create a default user (demo account) if it doesn't exist
INSERT INTO users (username, email, password) VALUES
  ('demo', 'demo@example.com', '$2a$10$8K1p/a0dL3LczsXH.F0EuOvKJL.mGJfPavNjJTfGJCcTLhO0hDPDu')
ON DUPLICATE KEY UPDATE id=id;

-- Update existing todos to belong to the demo user (user_id = 1)
UPDATE todos SET user_id = 1 WHERE user_id IS NULL;

-- Make user_id NOT NULL after updating existing records
ALTER TABLE todos MODIFY user_id INT NOT NULL;

