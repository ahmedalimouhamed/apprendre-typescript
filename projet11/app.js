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
class App {
    constructor() {
        this.nextId = 1;
        this.todoRepository = new Repository();
        this.noteRepository = new Repository();
        this.initTodos();
        this.initNotes();
        this.initTabs();
    }
    initTodos() {
        const form = document.getElementById('todo-form');
        const input = document.getElementById('todo-input');
        const list = document.getElementById('todo-list');
        form.addEventListener('submit', e => {
            e.preventDefault();
            this.addTodo(input.value);
            input.value = "";
        });
        this.renderTodos(list);
    }
    initNotes() {
        const form = document.getElementById('note-form');
        const titleInput = document.getElementById('note-title');
        const contentInput = document.getElementById('note-content');
        const list = document.getElementById('note-list');
        form.addEventListener('submit', e => {
            e.preventDefault();
            this.addNote(titleInput.value, contentInput.value);
            titleInput.value = "";
            contentInput.value = "";
        });
        this.renderNotes(list);
    }
    initTabs() {
        const tabs = document.querySelectorAll('.tab-btn');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                var _a;
                document.querySelectorAll('.tab-btn, .tab-content').forEach(el => {
                    el.classList.remove('active');
                });
                tab.classList.add('active');
                const tabName = tab.getAttribute('data-tab');
                (_a = document.getElementById(`${tabName}-tab`)) === null || _a === void 0 ? void 0 : _a.classList.add('active');
            });
        });
    }
    addTodo(text) {
        const newTodo = {
            id: this.nextId++,
            text,
            completed: false
        };
        this.todoRepository.add(newTodo);
        this.renderTodos(document.getElementById('todo-list'));
    }
    deleteTodo(id) {
        this.todoRepository.delete(id);
        this.renderTodos(document.getElementById('todo-list'));
    }
    addNote(title, content) {
        const newNote = {
            id: this.nextId++,
            title,
            content,
            createdAt: new Date()
        };
        this.noteRepository.add(newNote);
        this.renderNotes(document.getElementById('note-list'));
    }
    deleteNote(id) {
        this.noteRepository.delete(id);
        this.renderNotes(document.getElementById('note-list'));
    }
    toggleTodo(id) {
        const todo = this.todoRepository.getById(id);
        if (todo) {
            this.todoRepository.update(id, { completed: !todo.completed });
            this.renderTodos(document.getElementById('todo-list'));
        }
    }
    renderTodos(list) {
        list.innerHTML = '';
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
            list.appendChild(li);
        });
    }
    renderNotes(list) {
        list.innerHTML = '';
        this.noteRepository.getAll().forEach(note => {
            const li = document.createElement('li');
            li.innerHTML = `
                <h3>${note.title}</h3>
                <p>${note.content}</p>
                <p>${note.createdAt.toLocaleString()}</p>

                <button class="delete-btn">Delete</button>
            `;
            li.querySelector('.delete-btn').addEventListener('click', () => {
                this.deleteNote(note.id);
            });
            list.appendChild(li);
        });
    }
}
new App();
