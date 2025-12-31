const API_URL = '/api/todos';
let currentFilter = 'all';
let todos = [];

// DOM Elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');

// Event Listeners
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTodos();
    });
});

// Initialize app
init();

async function init() {
    await fetchTodos();
    renderTodos();
}

// Fetch all todos from API
async function fetchTodos() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (data.success) {
            todos = data.data;
            updateStats();
        }
    } catch (error) {
        console.error('Error fetching todos:', error);
        alert('Failed to load todos. Please check if the server is running.');
    }
}

// Add a new todo
async function addTodo() {
    const title = todoInput.value.trim();
    
    if (title === '') {
        alert('Please enter a todo!');
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title })
        });

        const data = await response.json();
        
        if (data.success) {
            todos.push(data.data);
            todoInput.value = '';
            renderTodos();
            updateStats();
        } else {
            alert(data.message || 'Failed to add todo');
        }
    } catch (error) {
        console.error('Error adding todo:', error);
        alert('Failed to add todo. Please try again.');
    }
}

// Toggle todo completion
async function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed: !todo.completed })
        });

        const data = await response.json();
        
        if (data.success) {
            todo.completed = data.data.completed;
            renderTodos();
            updateStats();
        }
    } catch (error) {
        console.error('Error toggling todo:', error);
        alert('Failed to update todo. Please try again.');
    }
}

// Delete a todo
async function deleteTodo(id) {
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();
        
        if (data.success) {
            todos = todos.filter(t => t.id !== id);
            renderTodos();
            updateStats();
        }
    } catch (error) {
        console.error('Error deleting todo:', error);
        alert('Failed to delete todo. Please try again.');
    }
}

// Edit a todo
async function editTodo(id, newTitle) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title: newTitle })
        });

        const data = await response.json();
        
        if (data.success) {
            const todo = todos.find(t => t.id === id);
            if (todo) {
                todo.title = data.data.title;
                renderTodos();
            }
        }
    } catch (error) {
        console.error('Error editing todo:', error);
        alert('Failed to edit todo. Please try again.');
    }
}

// Render todos to DOM
function renderTodos() {
    // Filter todos based on current filter
    let filteredTodos = todos;
    
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(t => t.completed);
    }

    // Show/hide empty state
    if (filteredTodos.length === 0) {
        emptyState.classList.remove('hidden');
        todoList.innerHTML = '';
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    // Render todo items
    todoList.innerHTML = filteredTodos.map(todo => `
        <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <input 
                type="checkbox" 
                class="todo-checkbox" 
                ${todo.completed ? 'checked' : ''}
                onchange="toggleTodo(${todo.id})"
            >
            <span class="todo-text">${escapeHtml(todo.title)}</span>
            <div class="todo-actions">
                <button class="btn btn-small btn-edit" onclick="startEdit(${todo.id})">Edit</button>
                <button class="btn btn-small btn-delete" onclick="deleteTodo(${todo.id})">Delete</button>
            </div>
        </li>
    `).join('');
}

// Start editing a todo
function startEdit(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    const todoItem = document.querySelector(`[data-id="${id}"]`);
    const currentTitle = todo.title;

    todoItem.innerHTML = `
        <input 
            type="text" 
            class="edit-input" 
            value="${escapeHtml(currentTitle)}"
            id="edit-input-${id}"
        >
        <div class="edit-actions">
            <button class="btn btn-small btn-save" onclick="saveEdit(${id})">Save</button>
            <button class="btn btn-small btn-cancel" onclick="cancelEdit()">Cancel</button>
        </div>
    `;

    const input = document.getElementById(`edit-input-${id}`);
    input.focus();
    input.select();

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveEdit(id);
        } else if (e.key === 'Escape') {
            cancelEdit();
        }
    });
}

// Save edited todo
async function saveEdit(id) {
    const input = document.getElementById(`edit-input-${id}`);
    const newTitle = input.value.trim();

    if (newTitle === '') {
        alert('Todo title cannot be empty!');
        return;
    }

    await editTodo(id, newTitle);
}

// Cancel editing
function cancelEdit() {
    renderTodos();
}

// Update statistics
function updateStats() {
    const total = todos.length;
    const active = todos.filter(t => !t.completed).length;
    const completed = todos.filter(t => t.completed).length;

    totalCount.textContent = `${total} total`;
    activeCount.textContent = `${active} active`;
    completedCount.textContent = `${completed} completed`;
}

// Utility function to escape HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

