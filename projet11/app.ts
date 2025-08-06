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

interface Note{
    id: number;
    title: string;
    content: string;
    createdAt: Date;
}

class App{
    private todoRepository: Repository<Todo>;
    private noteRepository: Repository<Note>;
    private nextId: number = 1;

    constructor(){
        this.todoRepository = new Repository<Todo>();
        this.noteRepository = new Repository<Note>();

        this.initTodos();
        this.initNotes();
        this.initTabs();
    }

    private initTodos(): void{
        const form = document.getElementById('todo-form') as HTMLFormElement;
        const input = document.getElementById('todo-input') as HTMLInputElement;
        const list = document.getElementById('todo-list') as HTMLUListElement;
        
        form.addEventListener('submit', e => {
            e.preventDefault();
            this.addTodo(input.value);
            input.value = "";
        })
        this.renderTodos(list);
    }

    private initNotes(): void{
        const form = document.getElementById('note-form') as HTMLFormElement;
        const titleInput = document.getElementById('note-title') as HTMLInputElement;
        const contentInput = document.getElementById('note-content') as HTMLTextAreaElement;
        const list = document.getElementById('note-list') as HTMLUListElement;

        form.addEventListener('submit', e => {
            e.preventDefault();
            this.addNote(titleInput.value, contentInput.value);
            titleInput.value = "";
            contentInput.value = "";
        });

        this.renderNotes(list);
    }

    private initTabs(): void{
        const tabs = document.querySelectorAll('.tab-btn');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn, .tab-content').forEach(el => {
                    console.log(el);
                    el.classList.remove('active');
                });

                tab.classList.add('active');
                const tabName =  tab.getAttribute('data-tab');
                document.getElementById(`${tabName}-tab`)?.classList.add('active');
            })
        })
    }

    addTodo(text: string): void{
        const newTodo: Todo = {
            id: this.nextId++,
            text,
            completed: false
        };
        this.todoRepository.add(newTodo);
        this.renderTodos(document.getElementById('todo-list') as HTMLUListElement);
    }

    deleteTodo(id: number): void{
        this.todoRepository.delete(id);
        this.renderTodos(document.getElementById('todo-list') as HTMLUListElement);
    }

    addNote(title: string, content: string): void{
        const newNote: Note = {
            id: this.nextId++,
            title,
            content,
            createdAt: new Date()
        };
        this.noteRepository.add(newNote);
        this.renderNotes(document.getElementById('note-list') as HTMLUListElement);
    }

    deleteNote(id: number):void{
        this.noteRepository.delete(id);
        this.renderNotes(document.getElementById('note-list') as HTMLUListElement);
    }

    toggleTodo(id: number) : void{
        const todo = this.todoRepository.getById(id);
        if(todo){
            this.todoRepository.update(id, {completed: !todo.completed});
            this.renderTodos(document.getElementById('todo-list') as HTMLUListElement);
        }
    }

    private renderTodos(list: HTMLUListElement): void{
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

            li.querySelector('.delete-btn')!.addEventListener('click', () => {
                this.deleteTodo(todo.id);
            });

            li.querySelector('.toggle-btn')!.addEventListener('click', () => {
                this.toggleTodo(todo.id);
            });

            list.appendChild(li);
        })
    }

    private renderNotes(list: HTMLUListElement): void{
        list.innerHTML = '';
        this.noteRepository.getAll().forEach(note => {
            const li = document.createElement('li');
            li.innerHTML = `
                <h3>${note.title}</h3>
                <p>${note.content}</p>
                <p>${note.createdAt.toLocaleString()}</p>

                <button class="delete-btn">Delete</button>
            `;

            li.querySelector('.delete-btn')!.addEventListener('click', () => {
                this.deleteNote(note.id);
            });

            list.appendChild(li);
        })
    }
}

new App();