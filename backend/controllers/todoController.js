const { pool } = require('../config/database');

// Get all todos (only user's todos)
const getAllTodos = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const [rows] = await pool.query(
      'SELECT * FROM todos WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch todos',
      error: error.message
    });
  }
};

// Get a single todo by ID (only if it belongs to user)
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
    console.error('Error fetching todo:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch todo',
      error: error.message
    });
  }
};

// Create a new todo (associated with user)
const createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    const userId = req.user.id;
    
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }
    
    const [result] = await pool.query(
      'INSERT INTO todos (user_id, title, completed) VALUES (?, ?, ?)',
      [userId, title.trim(), false]
    );
    
    // Fetch the newly created todo
    const [rows] = await pool.query(
      'SELECT * FROM todos WHERE id = ?',
      [result.insertId]
    );
    
    res.status(201).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create todo',
      error: error.message
    });
  }
};

// Update a todo (only if it belongs to user)
const updateTodo = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    const { title, completed } = req.body;
    
    // Check if todo exists and belongs to user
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
    
    // Build update query dynamically
    const updates = [];
    const values = [];
    
    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title.trim());
    }
    
    if (completed !== undefined) {
      updates.push('completed = ?');
      values.push(completed);
    }
    
    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }
    
    values.push(id);
    values.push(userId);
    
    await pool.query(
      `UPDATE todos SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
      values
    );
    
    // Fetch updated todo
    const [rows] = await pool.query(
      'SELECT * FROM todos WHERE id = ?',
      [id]
    );
    
    res.json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error updating todo:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update todo',
      error: error.message
    });
  }
};

// Delete a todo (only if it belongs to user)
const deleteTodo = async (req, res) => {
  try {
    console.log(req.user.id, "req.user.id")
    console.log(req.params.id, "req.params.id")
    const id = parseInt(req.params.id);
    const userId = req.user.id;
    
    // Check if todo exists and belongs to user
    const [existing] = await pool.query(
      'SELECT * FROM todos WHERE id = ?',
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
    console.error('Error deleting todo:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete todo',
      error: error.message
    });
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};

