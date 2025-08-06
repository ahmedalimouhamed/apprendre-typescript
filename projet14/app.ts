type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

interface BaseOrder{
    id: string;
    customerId: string;
    createdAt: Date;
    status: OrderStatus;
}

interface DigitalOrder extends BaseOrder{
    type: 'digital';
    items: DigitalItem[];
    downloadLink: string[];
    licenseKey?: string;
}

interface PhysicalOrder extends BaseOrder{
    type: 'physical';
    items: PhysicalItem[];
    shippingAddress: string;
    trackingNumber?: string;
}

interface ServiceOrder extends BaseOrder{
    type: 'service';
    service: ServiceItem;
    scheduleDate: Date;
    assignedTo?: string;
}

type DigitalItem = {
    productId: string;
    name: string;
    fileType: string;
    sizeMB: number;
}

type PhysicalItem = {
    productId: string;
    name: string;
    quantity: number;
    weightKg: number;
}

type ServiceItem = {
    serviceId: string;
    name: string;
    durationHours: number;
    requirments: string[];
}

type Order = DigitalOrder | PhysicalOrder | ServiceOrder;

class OrderService{
    private orders: Order[] = [];

    private isPhysicalOrder(order: Order): order is PhysicalOrder{
        return order.type === 'physical';
    }

    private hasTrackingNumber(order: Order): order is PhysicalOrder & {trackingNumber: string}{
        return this.isPhysicalOrder(order) && 'trackingNumber' in order && !!order.trackingNumber;
    }

    addOrder<T extends Order>(order: Omit<T, 'id' | 'createdAt' | 'status'>): T{
        console.log("Adding order : ", order);
        console.log("---------------------");
        const newOrder = {
            ...order,
            id: this.generateId(),
            createdAt: new Date(),
            status: 'pending' as OrderStatus
        }as T;

        this.orders.push(newOrder);
        return newOrder;
    }

    updateOrderStatus(id: string, status: OrderStatus): Order | undefined{
        const order = this.orders.find(o => o.id === id);
        if(!order) return undefined;

        if(status === "shipped"){
            if(this.isPhysicalOrder(order) && !order.trackingNumber){
                throw new Error("Tracking number is required for physical orders");
            }

            if(order.type === 'service' && !order.assignedTo){
                throw new Error("Assigned to is required for service orders");
            }
        }

        const updated = {
            ...order,
            status: 'shipped' as OrderStatus
        };

        this.orders = this.orders.map(o => o.id === id ? updated : o);
        return updated;
    }

    getOrdersByStatus<T extends Order>(type: T['type'], status: OrderStatus): T[]{
        return this.orders.filter((order) => 
            order.type === type && 
            order.status === status
        ) as T[];
    }

    processPhysicalOrder(id: string, trackingNumber: string): PhysicalOrder | undefined{
        const order = this.orders.find(o => o.id === id);

        if(!order || !this.isPhysicalOrder(order)){
            return undefined;
        }

        const updated = {
            ...order,
            trackingNumber, 
            status: "processing" as OrderStatus
        }

        this.orders = this.orders.map(o => o.id === id ? updated : o);
        return updated;
    }
    getShippingReport(): {shipped: PhysicalOrder[], pending: PhysicalOrder[]}{
        return {
            shipped: this.orders.filter((order) : order is PhysicalOrder & {status: 'shipped'} => 
                this.isPhysicalOrder(order) && order.status === 'shipped'
            ),

            pending: this.orders.filter((order) : order is PhysicalOrder & {status: 'pending'} => 
                this.isPhysicalOrder(order) && (order.status === 'pending' || order.status === 'processing')
            ) 
        };
    }

    private generateId(): string{
        return 'ord-' + Math.random().toString(36).substring(2, 9);
    }
}

const orderService = new OrderService();

const digitalOrder = orderService.addOrder<DigitalOrder>({
    type: 'digital',
    customerId: 'cust-123',
    items: [
        {
            productId: 'dig-123',
            name: 'E-book TypeScript',
            fileType: 'PDF',
            sizeMB: 10
        }, {
            productId: 'dig-124',
            name: 'E-book JavaScript',
            fileType: 'PDF',
            sizeMB: 10
        }
    ],
    downloadLink: ['https://example.com/digital/123', 'https://example.com/digital/124']
});

const physicalOrder = orderService.addOrder<PhysicalOrder>({
    type: 'physical',
    customerId: 'cust-456',
    items: [
        {
            productId: 'phy-123',
            name: 'Book TypeScript',
            quantity: 1,
            weightKg: 0.5
        }, {
            productId: 'phy-124',
            name: 'Book JavaScript',
            quantity: 1,
            weightKg: 0.5
        }
    ],
    shippingAddress: '123 Main St, City, Country',
});

const serviceOrder = orderService.addOrder<ServiceOrder>({
    type: 'service',
    customerId: 'cust-789',
    service: {
        serviceId: 'srv-123',
        name: 'Consulting',
        durationHours: 8,
        requirments: ['Remote', 'Online']
    },
    scheduleDate: new Date('2023-10-01'),
    assignedTo: 'John Doe'
});

function processOrder(order: Order){
    if(order.type === 'digital'){
        console.log(`Processing digital order with ${order.items.length} items`);
    }else if(order.type === 'physical'){
        console.log(`Shipping to : ${order.shippingAddress}`);
        if(order.items.some(item => item.weightKg > 5)){
            console.log("Heavy item detected - special handing required");
        }
    }else if(order.type === 'service'){
        console.log(`Scheduling service for ${order.scheduleDate.toLocaleDateString()}`);
    }
}

try{
    const processedOrder = orderService.processPhysicalOrder(
        physicalOrder.id,
        'TRACK-123456'
    );

    if(processedOrder){
        console.log(`Order shipped with tracking : ${processedOrder.trackingNumber}`)
    }
}catch(error:any){
    console.error("Error processing order : ", error.message);
}

const shippingReport = orderService.getShippingReport();
console.log(`Shipped orders : ${shippingReport.shipped.length}`);
console.log(`Pending physicak orders : ${shippingReport.pending.length}`);

const pendingPhysicalOrders = orderService.getOrdersByStatus<PhysicalOrder>('physical', 'pending');
pendingPhysicalOrders.forEach(order => {
    console.log(`Pending order to : ${order.shippingAddress}`);
})