const BASE_URL = 'http://localhost:8080/TasksAPI/api/task';

export const api = {
    async fetchTasks() {
        const res = await fetch(BASE_URL);
        return await res.json();
    },

    async addTask(task) {
        const res = await fetch(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(task)
        });
        return await res.json();
    },

    async updateTask(task) {
        const res = await fetch(BASE_URL, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(task)
        });
        return await res.json();
    },

    async deleteTask(id) {
        await fetch(`${BASE_URL}?id=${id}`, {
            method: 'DELETE'
        });
    }
};