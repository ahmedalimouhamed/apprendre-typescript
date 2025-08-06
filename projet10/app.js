"use strict";
class Repository {
    constructor() {
        this.items = [];
    }
    getAll() {
        return this.items;
    }
    getById(id) {
        return this.items.find(item => item.id === id);
    }
    add(item) {
        this.items.push(item);
    }
    update(id, item) {
        const index = this.items.findIndex(i => i.id === id);
        if (index !== -1) {
            this.items[index] = Object.assign(Object.assign({}, this.items[index]), item);
        }
    }
    delete(id) {
        this.items = this.items.filter(item => item.id !== id);
    }
}
class TodoApp {
    constructor() {
        this.nextId = 1;
        this.todoRepository = new Repository();
        this.form = document.getElementById('todo-form');
        this.input = document.getElementById('todo-input');
        this.list = document.getElementById('todo-list');
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTodo(this.input.value);
            this.input.value = "";
        });
    }
    addTodo(text) {
        const newTodo = {
            id: this.nextId++,
            text,
            completed: false
        };
        this.todoRepository.add(newTodo);
        this.renderTodos();
    }
    deleteTodo(id) {
        this.todoRepository.delete(id);
        this.renderTodos();
    }
    toggleTodo(id) {
        const todo = this.todoRepository.getById(id);
        if (todo) {
            this.todoRepository.update(id, { completed: !todo.completed });
            this.renderTodos();
        }
    }
    renderTodos() {
        this.list.innerHTML = '';
        this.todoRepository.getAll().forEach(todo => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span style="text-decoration: ${todo.completed ? 'line-through' : 'none'}">
                    ${todo.text}
                </span>

                <div>
                    <button class="toggle-btn">Toggle</button>
                    <button class="delete-btn">Delete</button>
                </div>
            `;
            li.querySelector('.delete-btn').addEventListener('click', () => {
                this.deleteTodo(todo.id);
            });
            li.querySelector('.toggle-btn').addEventListener('click', () => {
                this.toggleTodo(todo.id);
            });
            this.list.appendChild(li);
        });
    }
}
new TodoApp();
