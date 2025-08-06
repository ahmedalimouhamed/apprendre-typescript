"use strict";
class TodoApp {
    constructor() {
        this.todos = [];
        this.nextId = 1;
        this.form = document.getElementById("todo-form");
        this.input = document.getElementById("todo-input");
        this.list = document.getElementById("todo-list");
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
        this.todos.push(newTodo);
        this.renderTodos();
    }
    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.renderTodos();
    }
    toggleTodo(id) {
        console.log(id);
        this.todos = this.todos.map(todo => {
            console.log(todo);
            return todo.id === id ? Object.assign(Object.assign({}, todo), { completed: !todo.completed }) : todo;
        });
        this.renderTodos();
    }
    renderTodos() {
        this.list.innerHTML = '';
        this.todos.forEach(todo => {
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
