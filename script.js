// Storage keys
const PROJECTS_KEY = 'todoProjects';
let projects = JSON.parse(localStorage.getItem(PROJECTS_KEY)) || ['Default'];
let currentProject = projects[0];
let todos = JSON.parse(localStorage.getItem(currentProject)) || [];

// Elements
const projectList = document.getElementById('project-list');
const addProjectBtn = document.getElementById('add-project');
const newProjectName = document.getElementById('new-project-name');
const todoList = document.getElementById('todo-list');
const addTodoBtn = document.getElementById('add-todo');
const todoTitle = document.getElementById('todo-title');
const todoDesc = document.getElementById('todo-desc');
const todoDue = document.getElementById('todo-due');
const todoPriority = document.getElementById('todo-priority');

// Helpers
function saveProjects() {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

function saveTodos() {
    localStorage.setItem(currentProject, JSON.stringify(todos));
}

// Render
function renderProjects() {
    projectList.innerHTML = '';
    projects.forEach(p => {
        const li = document.createElement('li');
        li.textContent = p;
        li.addEventListener('click', () => {
            currentProject = p;
            todos = JSON.parse(localStorage.getItem(currentProject)) || [];
            renderTodos();
        });
        projectList.appendChild(li);
    });
}

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((t, i) => {
        const li = document.createElement('li');
        li.textContent = `${t.title} - ${t.dueDate} [${t.priority}]`;
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => {
            todos.splice(i, 1);
            saveTodos();
            renderTodos();
        });
        li.appendChild(delBtn);
        todoList.appendChild(li);
    });
}

// Events
addProjectBtn.addEventListener('click', () => {
    const name = newProjectName.value.trim();
    if (name && !projects.includes(name)) {
        projects.push(name);
        saveProjects();
        newProjectName.value = '';
        renderProjects();
    }
});

addTodoBtn.addEventListener('click', () => {
    const todo = {
        title: todoTitle.value,
        description: todoDesc.value,
        dueDate: todoDue.value,
        priority: todoPriority.value
    };
    todos.push(todo);
    saveTodos();
    renderTodos();
    todoTitle.value = '';
    todoDesc.value = '';
    todoDue.value = '';
    todoPriority.value = 'Low';
});

// Initial render
renderProjects();
renderTodos();