interface Todo{
    id: number;
    text: string;
    completed: boolean;
}

class TodoApp{
    private todos: Todo[] = [];
    private form: HTMLFormElement;
    private input: HTMLInputElement;
    private list: HTMLUListElement;
    private nextId: number = 1;

    constructor(){
        this.form = document.getElementById("todo-form") as HTMLFormElement;
        this.input = document.getElementById("todo-input") as HTMLInputElement;
        this.list = document.getElementById("todo-list") as HTMLUListElement;

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTodo(this.input.value);
            this.input.value = "";
        })
    }

    addTodo(text: string): void{
        const newTodo: Todo = {
            id: this.nextId++,
            text,
            completed: false
        };
        this.todos.push(newTodo);
        this.renderTodos();
    }

    deleteTodo(id: number): void{
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.renderTodos();
    }

    toggleTodo(id:number):void{
        console.log(id);
        this.todos = this.todos.map(todo => {
            console.log(todo);
            return todo.id === id ? {...todo, completed: !todo.completed}: todo
        });
        this.renderTodos();
    }

    renderTodos(): void{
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

            li.querySelector('.delete-btn')!.addEventListener('click', () => {
                this.deleteTodo(todo.id);
            });

            li.querySelector('.toggle-btn')!.addEventListener('click', () => {
                this.toggleTodo(todo.id);
            });

            this.list.appendChild(li);
        })
    }
}

new TodoApp();