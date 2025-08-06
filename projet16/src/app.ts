declare const Chart: any;

// Type pour les opérations avec message d'erreur optionnel
type OperationResult<T, E = string> = [success: boolean, data?: T, error?: E];

// Interface de base pour les entités avec ID
type EntityID = string | number;
interface Entity<T extends EntityID> {
    id: T;
    createdAt: Date;
    updatedAt: Date;
}

// Types des entités CRM
type CRMEntityType = 'customer' | 'deal' | 'activity';

// Map des types d'entités CRM
type CRMEntityDataMap = {
    customer: Customer;
    deal: Deal;
    activity: Activity;
};

// Interfaces des entités CRM
interface Customer extends Entity<string> {
    name: string;
    email: string;
    status: 'lead' | 'active' | 'churned';
    company?: string;
}

interface Deal extends Entity<number> {
    customerId: string;
    amount: number;
    stage: 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';
    expectedClose?: Date;
}

interface Activity extends Entity<string> {
    type: 'call' | 'email' | 'meeting';
    customerId: string;
    notes: string;
    date: Date;
}

// Configuration du repository
interface RepositoryConfig<T extends CRMEntityType> {
    type: T;
    storageKey: string;
    initialData: CRMEntityDataMap[T][];
}

// Classe de base pour les repositories
abstract class CRMRepository<T extends CRMEntityType> {
    protected items: CRMEntityDataMap[T][];
    protected readonly type: T;
    protected readonly storageKey: string;

    constructor(config: RepositoryConfig<T>) {
        this.type = config.type;
        this.storageKey = config.storageKey;
        this.items = this.loadData() || config.initialData;
    }

    // Méthode de vérification de type
    protected isOfType<U extends T>(item: CRMEntityDataMap[T], type: U): item is CRMEntityDataMap[U] {
        return item && this.type === type;
    }

    // Méthodes CRUD
    getAll(): OperationResult<CRMEntityDataMap[T][]> {
        try {
            return [true, this.items];
        } catch (error) {
            return [false, undefined, error instanceof Error ? error.message : 'Failed to fetch data'];
        }
    }

    getById(id: CRMEntityDataMap[T]['id']): OperationResult<CRMEntityDataMap[T]> {
        const item = this.items.find(item => item.id === id);
        if (!item) return [false, undefined, `${this.type} not found`];
        return [true, item];
    }

    create<U extends CRMEntityDataMap[T]>(item: Omit<U, keyof Entity<any>>): OperationResult<U> {
        try {
            const newItem = {
                ...item,
                id: this.generateId(),
                createdAt: new Date(),
                updatedAt: new Date(),
            } as U;

            this.items.push(newItem);
            this.saveData();
            return [true, newItem];
        } catch (error) {
            return [false, undefined, error instanceof Error ? error.message : 'Creation failed'];
        }
    }

    // Méthode abstraite pour la génération d'ID
    protected abstract generateId(): CRMEntityDataMap[T]['id'];

    // Méthodes de persistance
    private loadData(): CRMEntityDataMap[T][] | null {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : null;
    }

    private saveData(): void {
        localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    }
}

// Repository spécifique pour les clients
class CustomerRepository extends CRMRepository<'customer'> {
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

    protected generateId(): string {
        return `cust-${Date.now()}`;
    }

    getActiveCustomers(): OperationResult<Customer[]> {
        const [success, customers] = this.getAll();
        if (!success || !customers) return [false, undefined, 'Failed to fetch customers'];
        const activeCustomers = customers.filter(c => c.status === 'active');
        return [true, activeCustomers];
    }
}

// Repository spécifique pour les deals
class DealRepository extends CRMRepository<'deal'> {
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

    protected generateId(): number {
        return this.items.length > 0 ? Math.max(...this.items.map(d => d.id)) + 1 : 1;
    }

    getDealStats(): [total: number, won: number, lost: number] {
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
    private customerRepo = new CustomerRepository();
    private dealRepo = new DealRepository();
    private dealChart:any;

    constructor() {
        this.initUI();
        this.renderCustomerTable();
        this.renderDealChart();
    }

    private initUI(): void {
        // Formulaire client
        const customerForm = document.getElementById('customer-form') as HTMLFormElement;
        if (!customerForm) return;
        
        customerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(customerForm);
            const customerData: Omit<Customer, keyof Entity<string>> = {
                name: formData.get('name') as string,
                email: formData.get('email') as string,
                status: formData.get('status') as 'lead' | 'active' | 'churned',
                company: formData.get('company') as string,
            };

            const [success] = this.customerRepo.create(customerData);
            if (success) {
                this.renderCustomerTable();
                customerForm.reset();
            }
        });

        // Formulaire deal
        const dealForm = document.getElementById('deal-form') as HTMLFormElement;
        if (!dealForm) return;

        dealForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(dealForm);
            const dealData: Omit<Deal, keyof Entity<number>> = {
                customerId: formData.get('customerId') as string,
                amount: Number(formData.get('amount')),
                stage: formData.get('stage') as 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost',
                expectedClose: formData.get('expectedClose') ? new Date(formData.get('expectedClose') as string) : undefined,
            };

            const [success] = this.dealRepo.create(dealData);
            if (success) {
                this.renderDealChart();
                dealForm.reset();
            }
        });
    }

    private renderCustomerTable(): void {
        const tableBody = document.getElementById('customer-table-body');
        if (!tableBody) return;

        const [success, customers] = this.customerRepo.getAll();
        if (!success || !customers) return;

        tableBody.innerHTML = customers.map((customer) => 
            `<tr>
                <td>${customer.id}</td>
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.status}</td>
                <td>${customer.company || '-'}</td>
                <td>
                    <button data-id="${customer.id}" class="delete-customer">Delete</button>
                </td>
            </tr>`
        ).join('');

        // Ajout des event listeners pour les boutons delete
        const deleteButtons = document.querySelectorAll('.delete-customer');
        deleteButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                const id = (e.target as HTMLElement).dataset.id;
                if (id) {
                    this.deleteCustomer(id);
                }
            });
        });
    }

    private async deleteCustomer(id: string): Promise<void> {
        try {
            const [success] = await this.customerRepo.getById(id);
            if (success) {
                // TODO: Implémenter la suppression
                this.renderCustomerTable();
            }
        } catch (error) {
            console.error('Failed to delete customer:', error);
        }
    }

    renderDealChart(): void {
        const element = document.getElementById('deal-chart');
        if (!element || !(element instanceof HTMLCanvasElement)) return;
    
        const [success, deals] = this.dealRepo.getAll();
        if (!success || !deals) return;
    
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
        } else {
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