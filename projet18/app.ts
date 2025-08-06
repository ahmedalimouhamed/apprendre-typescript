enum Category{
    Electronics = "electronics",
    Clothing = "clothing",
    Books = "books"
}

type Product = {
    id: number;
    name: string;
    price: number;
    category:Category
};


type FilterTuple = [keyof Product, string | number];

class ApiClient<T> {
    private endpoint: string;

    constructor(endpoint: string){
        this.endpoint = endpoint;
    }

    async getAll(): Promise<T[]>{
        const response = await fetch(`http://localhost:3000/${this.endpoint}`);
        if(!response.ok) throw new Error('Failed to fetch data');
        return response.json();
    }

    async create(item: Omit<T, "id">): Promise<T>{
        const response: Response | void = await fetch(`http://localhost:3000/${this.endpoint}`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(item)
        }).then(() => console.log("Product added successfully ", item));

        return response?.json();
    }

    async delete(id: number): Promise<void>{
        await fetch(`http://localhost:3000/${this.endpoint}/${id}`, {
            method: "DELETE"
        });
    }
}

class ProductApp{
    private api = new ApiClient<Product>("products");
    private form = document.getElementById('product-form') as HTMLFormElement;
    private table = document.getElementById('product-table') as HTMLTableElement;

    constructor(){
        this.loadProducts();
        this.form.addEventListener("submit", (e) => this.handleSubmit(e));;
    }

    private async loadProducts(filter?:FilterTuple):Promise<void>{
        const products = await this.api.getAll();
        this.renderTable(products);
    }

    private renderTable(products: Product[]): void{
        this.table.innerHTML = `
            <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Prix</th>
                <th>Catégorie</th>
                <th>Actions</th>
            </tr>

            ${products.map(product => `
                <tr>
                    <td>${product.id}</td>
                    <td>${product.name}</td>
                    <td>${product.price}</td>
                    <td>${product.category}</td>
                    <td>
                        <button  class="delete-btn" data-id="${product.id}">Supprimer</button>
                    </td>
                </tr>
                
            `).join('')}
        `;

        this.table.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', () => {
                const id = Number((button as HTMLButtonElement).dataset.id);
                this.deleteProduct(id);
            });
        });
    }

    private async handleSubmit(e: Event): Promise<void>{
        e.preventDefault();
        const formData = new FormData(this.form);
        const newProduct = {
            id: await this.getId(),
            name: formData.get('name') as string,
            price: Number(formData.get("price")),
            category: formData.get("category") as Category
        };

        await this.api.create(newProduct);
        this.loadProducts();
        this.form.reset();
    }

    async deleteProduct(id: number): Promise<void>{
        console.log("Deleting product with id : ", id);
        try {
            await this.api.delete(id);
            this.loadProducts();
        } catch (error) {
            console.error('Failed to delete product:', error);
            alert('Failed to delete product. Please try again.');
        }
    }

    async getId(): Promise<number>{
        const products = await this.api.getAll();
        return Number(products[products.length - 1]!.id) + 1;
    }
}

const app = new ProductApp();
