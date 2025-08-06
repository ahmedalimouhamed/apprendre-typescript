"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Classe de base pour les repositories
class CRMRepository {
    constructor(config) {
        this.type = config.type;
        this.storageKey = config.storageKey;
        this.items = this.loadData() || config.initialData;
    }
    // Méthode de vérification de type
    isOfType(item, type) {
        return item && this.type === type;
    }
    // Méthodes CRUD
    getAll() {
        try {
            return [true, this.items];
        }
        catch (error) {
            return [false, undefined, error instanceof Error ? error.message : 'Failed to fetch data'];
        }
    }
    getById(id) {
        const item = this.items.find(item => item.id === id);
        if (!item)
            return [false, undefined, `${this.type} not found`];
        return [true, item];
    }
    create(item) {
        try {
            const newItem = Object.assign(Object.assign({}, item), { id: this.generateId(), createdAt: new Date(), updatedAt: new Date() });
            this.items.push(newItem);
            this.saveData();
            return [true, newItem];
        }
        catch (error) {
            return [false, undefined, error instanceof Error ? error.message : 'Creation failed'];
        }
    }
    // Méthodes de persistance
    loadData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : null;
    }
    saveData() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    }
}
// Repository spécifique pour les clients
class CustomerRepository extends CRMRepository {
    constructor() {
        super({
            type: 'customer',
            storageKey: 'crm-customers',
            initialData: [
                {
                    id: 'cust-1',
                    name: 'John Doe',
                    email: 'john@example.com',
                    status: 'active',
                    company: 'Acme Inc',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
            ],
        });
    }
    generateId() {
        return `cust-${Date.now()}`;
    }
    getActiveCustomers() {
        const [success, customers] = this.getAll();
        if (!success || !customers)
            return [false, undefined, 'Failed to fetch customers'];
        const activeCustomers = customers.filter(c => c.status === 'active');
        return [true, activeCustomers];
    }
}
// Repository spécifique pour les deals
class DealRepository extends CRMRepository {
    constructor() {
        super({
            type: 'deal',
            storageKey: 'crm-deals',
            initialData: [
                {
                    id: 1,
                    customerId: 'cust-1',
                    amount: 5000,
                    stage: 'proposal',
                    expectedClose: new Date('2023-12-31'),
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
            ],
        });
    }
    generateId() {
        return this.items.length > 0 ? Math.max(...this.items.map(d => d.id)) + 1 : 1;
    }
    getDealStats() {
        const deals = this.getAll()[1] || [];
        return [
            deals.length,
            deals.filter(d => d.stage === 'closed-won').length,
            deals.filter(d => d.stage === 'closed-lost').length,
        ];
    }
}
// Dashboard principal
class CRMDashboard {
    constructor() {
        this.customerRepo = new CustomerRepository();
        this.dealRepo = new DealRepository();
        this.initUI();
        this.renderCustomerTable();
        this.renderDealChart();
    }
    initUI() {
        // Formulaire client
        const customerForm = document.getElementById('customer-form');
        if (!customerForm)
            return;
        customerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(customerForm);
            const customerData = {
                name: formData.get('name'),
                email: formData.get('email'),
                status: formData.get('status'),
                company: formData.get('company'),
            };
            const [success] = this.customerRepo.create(customerData);
            if (success) {
                this.renderCustomerTable();
                customerForm.reset();
            }
        });
        // Formulaire deal
        const dealForm = document.getElementById('deal-form');
        if (!dealForm)
            return;
        dealForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(dealForm);
            const dealData = {
                customerId: formData.get('customerId'),
                amount: Number(formData.get('amount')),
                stage: formData.get('stage'),
                expectedClose: formData.get('expectedClose') ? new Date(formData.get('expectedClose')) : undefined,
            };
            const [success] = this.dealRepo.create(dealData);
            if (success) {
                this.renderDealChart();
                dealForm.reset();
            }
        });
    }
    renderCustomerTable() {
        const tableBody = document.getElementById('customer-table-body');
        if (!tableBody)
            return;
        const [success, customers] = this.customerRepo.getAll();
        if (!success || !customers)
            return;
        tableBody.innerHTML = customers.map((customer) => `<tr>
                <td>${customer.id}</td>
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.status}</td>
                <td>${customer.company || '-'}</td>
                <td>
                    <button data-id="${customer.id}" class="delete-customer">Delete</button>
                </td>
            </tr>`).join('');
        // Ajout des event listeners pour les boutons delete
        const deleteButtons = document.querySelectorAll('.delete-customer');
        deleteButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                if (id) {
                    this.deleteCustomer(id);
                }
            });
        });
    }
    deleteCustomer(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const [success] = yield this.customerRepo.getById(id);
                if (success) {
                    // TODO: Implémenter la suppression
                    this.renderCustomerTable();
                }
            }
            catch (error) {
                console.error('Failed to delete customer:', error);
            }
        });
    }
    renderDealChart() {
        const element = document.getElementById('deal-chart');
        if (!element || !(element instanceof HTMLCanvasElement))
            return;
        const [success, deals] = this.dealRepo.getAll();
        if (!success || !deals)
            return;
        const [total, won, lost] = this.dealRepo.getDealStats();
        const data = {
            labels: ['Total Deals', 'Won', 'Lost'],
            datasets: [{
                    data: [total, won, lost],
                    backgroundColor: [
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(75, 192, 192, 0.7)',
                        'rgba(255, 99, 132, 0.7)',
                    ],
                    borderColor: [
                        'rgba(54, 162, 235, 1)',
                        'rgba(75, 192, 192, 1)',
                        'rgba(255, 99, 132, 1)',
                    ],
                    borderWidth: 1
                }]
        };
        const options = {
            responsive: true,
            maintainAspectRatio: false,
            animation: false, // 🔥 Aucune animation
            plugins: {
                legend: { display: true },
                title: {
                    display: true,
                    text: 'Statistiques des deals'
                }
            }
        };
        if (this.dealChart) {
            // ✅ Met à jour les données et options sans recréer le graphique
            this.dealChart.data = data;
            this.dealChart.options = options;
            this.dealChart.update();
        }
        else {
            // ✅ Crée la chart si elle n'existe pas encore
            this.dealChart = new Chart(element, {
                type: 'pie',
                data,
                options
            });
        }
    }
}
new CRMDashboard();
