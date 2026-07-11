import { api } from './api.js';
import { ui } from './ui.js';

let tasks = [];

async function init() {
    tasks = await api.fetchTasks();
    
    renderUI();
    
    ui.setupEventListeners(handleDelete, handleToggle, handleEdit);
}

function renderUI() {
    ui.render(tasks, handleDelete, handleToggle, handleEdit);
}

async function handleDelete(id) {
    await api.deleteTask(id);
    tasks = tasks.filter(t => t.id != id);
    renderUI();
}

async function handleToggle(id) {
    const task = tasks.find(t => t.id == id);
    if (!task) return;
    
    const updated = { ...task, completed: !task.completed };
    await api.updateTask(updated);
    
    task.completed = updated.completed;
    renderUI();
}

async function handleEdit(id) {
    const task = tasks.find(t => t.id == id);
    const newText = prompt("Editar tarea:", task.text);
    
    if (newText && newText.trim()) {
        const updated = { ...task, text: newText };
        await api.updateTask(updated);
        
        task.text = newText;
        renderUI();
    }
}

document.querySelector(".btn-add").addEventListener('click', async () => {
    const input = document.querySelector(".inp");
    if (!input.value.trim()) return;

    const newTask = await api.addTask({ text: input.value, completed: false });
    tasks.push(newTask);
    input.value = '';
    renderUI();
});

init();