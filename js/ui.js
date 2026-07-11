export const ui = {

    list: document.querySelector(".taskList"),


    render(tasks, onDelete, onToggle, onEdit) {
        this.list.innerHTML = ''; 

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <span>${task.text}</span>
                <div class="actions">
                    <button class="btn-edit" data-id="${task.id}"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#171717" viewBox="0 0 256 256"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM51.31,160,136,75.31,152.69,92,68,176.68ZM48,179.31,76.69,208H48Zm48,25.38L79.31,188,164,103.31,180.69,120Zm96-96L147.31,64l24-24L216,84.68Z"></path></svg></button>
                    <button class="btn-toggle" data-id="${task.id}"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#24cc2f" viewBox="0 0 256 256"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg></button>
                    <button class="btn-delete" data-id="${task.id}"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#eb0000" viewBox="0 0 256 256"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"></path></svg></button>
                </div>
            `;
            
            this.list.appendChild(li);
        });
    },


    setupEventListeners(onDelete, onToggle, onEdit) {
        this.list.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            if (!id) return; 

            if (e.target.classList.contains('btn-delete')) {
                onDelete(id);
            } else if (e.target.classList.contains('btn-toggle')) {
                onToggle(id);
            } else if (e.target.classList.contains('btn-edit')) {
                onEdit(id);
            }
        });
    }
};