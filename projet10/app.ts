interface IRepository<T>{
    getAll(): T[];
    getById(id: number): T | undefined;
    add(item: T): void;
    update(id: number, item: Partial<T>):void;
    delete(id: number): void;
}

class Repository<T extends{id: number}> implements IRepository<T>{
    private items: T[] = [];

    getAll(): T[]{
        return this.items;
    }

    getById(id: number): T | undefined{
        return this.items.find(item => item.id === id);
    }

    add(item: T): void{
        this.items.push(item);
    }

    update(id: number, item: Partial<T>): void{
        const index = this.items.findIndex(i => i.id === id);
        if(index !== -1){
            this.items[index] = {...this.items[index], ...item};
        }
    }

    delete(id: number):void{
        this.items = this.items.filter(item => item.id !== id);
    }
}

interface Todo{
    id: number;
    text: string;
    completed: boolean;
}

class TodoApp{
    private todoRepository: Repository<Todo>;
    private form: HTMLFormElement;
    private input: HTMLInputElement;
    private list: HTMLUListElement;
    private nextId: number = 1;

    constructor(){
        this.todoRepository = new Repository<Todo>();
        this.form = document.getElementById('todo-form') as HTMLFormElement;
        this.input = document.getElementById('todo-input') as HTMLInputElement;
        this.list = document.getElementById('todo-list') as HTMLUListElement;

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

        this.todoRepository.add(newTodo);
        this.renderTodos();
    }

    deleteTodo(id: number): void{
        this.todoRepository.delete(id);
        this.renderTodos();
    }

    toggleTodo(id: number): void{
        const todo = this.todoRepository.getById(id);
        if(todo){
            this.todoRepository.update(id, {completed: !todo.completed});
            this.renderTodos();
        }
    }

    renderTodos(): void{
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
