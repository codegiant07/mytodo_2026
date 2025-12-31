const { pool } = require('../config/database');

// Get all todos
const getAllTodos = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM todos ORDER BY created_at DESC'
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

// Get a single todo by ID
const getTodoById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [rows] = await pool.query(
      'SELECT * FROM todos WHERE id = ?',
      [id]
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

// Create a new todo
const createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }
    
    const [result] = await pool.query(
      'INSERT INTO todos (title, completed) VALUES (?, ?)',
      [title.trim(), false]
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

// Update a todo
const updateTodo = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, completed } = req.body;
    
    // Check if todo exists
    const [existing] = await pool.query(
      'SELECT * FROM todos WHERE id = ?',
      [id]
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
    
    await pool.query(
      `UPDATE todos SET ${updates.join(', ')} WHERE id = ?`,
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

// Delete a todo
const deleteTodo = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    // Check if todo exists
    const [existing] = await pool.query(
      'SELECT * FROM todos WHERE id = ?',
      [id]
    );
    
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found'
      });
    }
    
    await pool.query(
      'DELETE FROM todos WHERE id = ?',
      [id]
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

