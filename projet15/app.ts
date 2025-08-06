type OperationResult<T, E = string> = [success: boolean, data?: T, error?:E];

interface Entity<T extends string | number>{
    id: T;
    createdAt: Date;
    updatedAt: Date;
}

type EntityType = 'user' | 'product' | 'order';

interface RepositoryConfig<T extends EntityType>{
    type: T,
    storageKey: string;
    initialData: EntityDataMap[T][];
}

type EntityDataMap = {
    user: User;
    product: Product;
    order: Order;
};

interface User extends Entity<string>{
    name: string;
    email: string;
    role: 'admin' | 'customer';
}

interface Product extends Entity<number>{
    name: string;
    price: number;
    inventory: [current: number, min: number];
}

interface Order extends Entity<string>{
    userId: string;
    products: [productId: number, quantity: number][];
    totalAmount: number;
    status: 'pending' | 'shipped' | 'delivered';
}

abstract class BaseRepository<T extends EntityType>{
    protected items : EntityDataMap[T][];
    protected readonly type: T;
    protected readonly storageKey: string;

    constructor(config: RepositoryConfig<T>){
        this.type = config.type;
        this.storageKey = config.storageKey;
        this.items = this.loadData() || config.initialData;
    }

    protected isOfType<U extends T>(item: EntityDataMap[T], type: U): item is EntityDataMap[U]{
        return this.type === type;
    }

    getAll(): OperationResult<EntityDataMap[T][]>{
        try{
            return [true, this.items];
        }catch(error:Error | unknown){
            return [false, undefined, error instanceof Error ? error.message : 'Unknown error']
        }
    }

    getById(id: EntityDataMap[T]['id']): OperationResult<EntityDataMap[T]>{
        const item = this.items.find(item => item.id === id);
        if(!item){
            return [false, undefined, 'Item not found'];
        }
        return [true, item];
    }

    create<U extends EntityDataMap[T]>(item: Omit<U, keyof Entity<any>>): OperationResult<U>{
        try{
            const newItem = {
                ...item,
                id: this.generateId(),
                createdAt: new Date(),
                updatedAt: new Date()
            } as U;

            this.items.push(newItem);
            this.saveData();
            return [true, newItem];
        }catch(error:Error | unknown){
            return [false, undefined, error instanceof Error ? error.message : 'Unknown error']
        }
    }

    protected abstract generateId(): EntityDataMap[T]['id'];

    private loadData(): EntityDataMap[T][] | null{
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : null;
    }

    private saveData(): void{
        localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    }
}

class UserRepository extends BaseRepository<'user'>{
    constructor(){
        super({
            type: 'user',
            storageKey: 'users',
            initialData: [
                {
                    id: 'user-1',
                    name: 'Admin',
                    email: 'admin@example.com',
                    role: 'admin',
                    createdAt: new Date(),
                    updatedAt: new Date()
                }
            ]
        });
    }

    protected generateId(): string{
        return `user-${Date.now()}`;
    }

    getAdmins(): OperationResult<User[]>{
        const allUsers = this.getAll();
        if(!allUsers[0]) return allUsers;

        const admins = allUsers[1]!.filter(user => user.role === 'admin');
        return [true, admins];
    }
}

class ProductRepository extends BaseRepository<'product'>{
    constructor(){
        super({
            type: 'product',
            storageKey: 'products',
            initialData: [
                {
                    id: 1,
                    name: 'Product 1',
                    price: 100,
                    inventory: [10, 5],
                    createdAt: new Date(),
                    updatedAt: new Date()
                }
            ]
        })
    }

    protected generateId():number{
        return this.items.length > 0 ? Math.max(...this.items.map(p => p.id)) + 1 : 1;
    }

    checkInventory(id: number): [inStock: boolean, current: number, required: number]{
        const product = this.items.find(p => p.id === id);

        if(!product) return [false, 0, 0];

        const [current, min] = product.inventory;
        return [current > min, current, min];
    }
}

