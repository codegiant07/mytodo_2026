const API_URL = '/api';
let currentFilter = 'all';
let todos = [];
let authToken = null;
let currentUser = null;

// DOM Elements - Auth
const authSection = document.getElementById('authSection');
const appSection = document.getElementById('appSection');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginFormElement = document.getElementById('loginFormElement');
const registerFormElement = document.getElementById('registerFormElement');
const showRegisterLink = document.getElementById('showRegister');
const showLoginLink = document.getElementById('showLogin');
const authMessage = document.getElementById('authMessage');

// DOM Elements - App
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');
const usernameDisplay = document.getElementById('username');
const logoutBtn = document.getElementById('logoutBtn');

// Initialize app
init();

function init() {
    // Check if user is already logged in
    authToken = localStorage.getItem('authToken');
    currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    
    if (authToken && currentUser) {
        verifyAndShowApp();
    } else {
        showAuth();
    }
    
    setupEventListeners();
}

function setupEventListeners() {
    // Auth event listeners
    loginFormElement.addEventListener('submit', handleLogin);
    registerFormElement.addEventListener('submit', handleRegister);
    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        showRegisterForm();
    });
    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        showLoginForm();
    });
    logoutBtn.addEventListener('click', handleLogout);
    
    // Todo event listeners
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
}

// Authentication Functions
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            authToken = data.data.token;
            currentUser = data.data.user;
            
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            showMessage('Login successful!', 'success');
            setTimeout(() => {
                showApp();
                fetchTodos();
            }, 500);
        } else {
            showMessage(data.message || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showMessage('Login failed. Please try again.', 'error');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            authToken = data.data.token;
            currentUser = data.data.user;
            
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            showMessage('Registration successful!', 'success');
            setTimeout(() => {
                showApp();
                fetchTodos();
            }, 500);
        } else {
            showMessage(data.message || 'Registration failed', 'error');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showMessage('Registration failed. Please try again.', 'error');
    }
}

async function verifyAndShowApp() {
    try {
        const response = await fetch(`${API_URL}/auth/verify`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            showApp();
            await fetchTodos();
        } else {
            handleLogout();
        }
    } catch (error) {
        console.error('Verification error:', error);
        handleLogout();
    }
}

function handleLogout() {
    authToken = null;
    currentUser = null;
    todos = [];
    
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    
    showAuth();
}

function showAuth() {
    authSection.style.display = 'flex';
    appSection.style.display = 'none';
    clearAuthForms();
}

function showApp() {
    authSection.style.display = 'none';
    appSection.style.display = 'block';
    
    if (currentUser) {
        usernameDisplay.textContent = `👋 ${currentUser.username}`;
    }
}

function showLoginForm() {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    clearAuthForms();
}

function showRegisterForm() {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    clearAuthForms();
}

function clearAuthForms() {
    loginFormElement.reset();
    registerFormElement.reset();
    authMessage.className = 'message';
    authMessage.style.display = 'none';
}

function showMessage(message, type) {
    authMessage.textContent = message;
    authMessage.className = `message ${type}`;
    authMessage.style.display = 'block';
    
    setTimeout(() => {
        authMessage.style.display = 'none';
    }, 5000);
}

// API Helper
async function apiRequest(url, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }
    
    const response = await fetch(url, {
        ...options,
        headers
    });
    
    // Handle 401 Unauthorized - token expired
    if (response.status === 401 || response.status === 403) {
        handleLogout();
        throw new Error('Session expired. Please login again.');
    }
    
    return response;
}

// Todo Functions
async function fetchTodos() {
    try {
        const response = await apiRequest(`${API_URL}/todos`);
        const data = await response.json();
        
        if (data.success) {
            todos = data.data;
            renderTodos();
            updateStats();
        }
    } catch (error) {
        console.error('Error fetching todos:', error);
        alert('Failed to load todos. ' + error.message);
    }
}

async function addTodo() {
    const title = todoInput.value.trim();
    
    if (title === '') {
        alert('Please enter a todo!');
        return;
    }

    try {
        const response = await apiRequest(`${API_URL}/todos`, {
            method: 'POST',
            body: JSON.stringify({ title })
        });

        const data = await response.json();
        
        if (data.success) {
            todos.unshift(data.data);
            todoInput.value = '';
            renderTodos();
            updateStats();
        } else {
            alert(data.message || 'Failed to add todo');
        }
    } catch (error) {
        console.error('Error adding todo:', error);
        alert('Failed to add todo. ' + error.message);
    }
}

async function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    try {
        const response = await apiRequest(`${API_URL}/todos/${id}`, {
            method: 'PUT',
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
        alert('Failed to update todo. ' + error.message);
    }
}

async function deleteTodo(id) {
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }

    try {
        const response = await apiRequest(`${API_URL}/todos/${id}`, {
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
        alert('Failed to delete todo. ' + error.message);
    }
}

async function editTodo(id, newTitle) {
    try {
        const response = await apiRequest(`${API_URL}/todos/${id}`, {
            method: 'PUT',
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
        alert('Failed to edit todo. ' + error.message);
    }
}

function renderTodos() {
    let filteredTodos = todos;
    
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(t => t.completed);
    }

    if (filteredTodos.length === 0) {
        emptyState.classList.remove('hidden');
        todoList.innerHTML = '';
        return;
    } else {
        emptyState.classList.add('hidden');
    }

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

async function saveEdit(id) {
    const input = document.getElementById(`edit-input-${id}`);
    const newTitle = input.value.trim();

    if (newTitle === '') {
        alert('Todo title cannot be empty!');
        return;
    }

    await editTodo(id, newTitle);
}

function cancelEdit() {
    renderTodos();
}

function updateStats() {
    const total = todos.length;
    const active = todos.filter(t => !t.completed).length;
    const completed = todos.filter(t => t.completed).length;

    totalCount.textContent = `${total} total`;
    activeCount.textContent = `${active} active`;
    completedCount.textContent = `${completed} completed`;
}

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
