var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var Category;
(function (Category) {
    Category["Electronics"] = "electronics";
    Category["Clothing"] = "clothing";
    Category["Books"] = "books";
})(Category || (Category = {}));
class ApiClient {
    constructor(endpoint) {
        this.endpoint = endpoint;
    }
    getAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const response = yield fetch(`http://localhost:3000/${this.endpoint}`);
            if (!response.ok)
                throw new Error('Failed to fetch data');
            return response.json();
        });
    }
    create(item) {
        return __awaiter(this, void 0, void 0, function* () {
            const response = yield fetch(`http://localhost:3000/${this.endpoint}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(item)
            }).then(() => console.log("Product added successfully ", item));
            return response === null || response === void 0 ? void 0 : response.json();
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            yield fetch(`http://localhost:3000/${this.endpoint}/${id}`, {
                method: "DELETE"
            });
        });
    }
}
class ProductApp {
    constructor() {
        this.api = new ApiClient("products");
        this.form = document.getElementById('product-form');
        this.table = document.getElementById('product-table');
        this.loadProducts();
        this.form.addEventListener("submit", (e) => this.handleSubmit(e));
        ;
    }
    loadProducts(filter) {
        return __awaiter(this, void 0, void 0, function* () {
            const products = yield this.api.getAll();
            this.renderTable(products);
        });
    }
    renderTable(products) {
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
                const id = Number(button.dataset.id);
                this.deleteProduct(id);
            });
        });
    }
    handleSubmit(e) {
        return __awaiter(this, void 0, void 0, function* () {
            e.preventDefault();
            const formData = new FormData(this.form);
            const newProduct = {
                id: yield this.getId(),
                name: formData.get('name'),
                price: Number(formData.get("price")),
                category: formData.get("category")
            };
            yield this.api.create(newProduct);
            this.loadProducts();
            this.form.reset();
        });
    }
    deleteProduct(id) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("Deleting product with id : ", id);
            try {
                yield this.api.delete(id);
                this.loadProducts();
            }
            catch (error) {
                console.error('Failed to delete product:', error);
                alert('Failed to delete product. Please try again.');
            }
        });
    }
    getId() {
        return __awaiter(this, void 0, void 0, function* () {
            const products = yield this.api.getAll();
            return Number(products[products.length - 1].id) + 1;
        });
    }
}
const app = new ProductApp();
export {};
//# sourceMappingURL=app.js.map