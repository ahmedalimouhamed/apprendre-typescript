"use strict";
class OrderService {
    constructor() {
        this.orders = [];
    }
    isPhysicalOrder(order) {
        return order.type === 'physical';
    }
    hasTrackingNumber(order) {
        return this.isPhysicalOrder(order) && 'trackingNumber' in order && !!order.trackingNumber;
    }
    addOrder(order) {
        console.log("Adding order : ", order);
        console.log("---------------------");
        const newOrder = Object.assign(Object.assign({}, order), { id: this.generateId(), createdAt: new Date(), status: 'pending' });
        this.orders.push(newOrder);
        return newOrder;
    }
    updateOrderStatus(id, status) {
        const order = this.orders.find(o => o.id === id);
        if (!order)
            return undefined;
        if (status === "shipped") {
            if (this.isPhysicalOrder(order) && !order.trackingNumber) {
                throw new Error("Tracking number is required for physical orders");
            }
            if (order.type === 'service' && !order.assignedTo) {
                throw new Error("Assigned to is required for service orders");
            }
        }
        const updated = Object.assign(Object.assign({}, order), { status: 'shipped' });
        this.orders = this.orders.map(o => o.id === id ? updated : o);
        return updated;
    }
    getOrdersByStatus(type, status) {
        return this.orders.filter((order) => order.type === type &&
            order.status === status);
    }
    processPhysicalOrder(id, trackingNumber) {
        const order = this.orders.find(o => o.id === id);
        if (!order || !this.isPhysicalOrder(order)) {
            return undefined;
        }
        const updated = Object.assign(Object.assign({}, order), { trackingNumber, status: "processing" });
        this.orders = this.orders.map(o => o.id === id ? updated : o);
        return updated;
    }
    getShippingReport() {
        return {
            shipped: this.orders.filter((order) => this.isPhysicalOrder(order) && order.status === 'shipped'),
            pending: this.orders.filter((order) => this.isPhysicalOrder(order) && (order.status === 'pending' || order.status === 'processing'))
        };
    }
    generateId() {
        return 'ord-' + Math.random().toString(36).substring(2, 9);
    }
}
const orderService = new OrderService();
const digitalOrder = orderService.addOrder({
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
const physicalOrder = orderService.addOrder({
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
const serviceOrder = orderService.addOrder({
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
function processOrder(order) {
    if (order.type === 'digital') {
        console.log(`Processing digital order with ${order.items.length} items`);
    }
    else if (order.type === 'physical') {
        console.log(`Shipping to : ${order.shippingAddress}`);
        if (order.items.some(item => item.weightKg > 5)) {
            console.log("Heavy item detected - special handing required");
        }
    }
    else if (order.type === 'service') {
        console.log(`Scheduling service for ${order.scheduleDate.toLocaleDateString()}`);
    }
}
try {
    const processedOrder = orderService.processPhysicalOrder(physicalOrder.id, 'TRACK-123456');
    if (processedOrder) {
        console.log(`Order shipped with tracking : ${processedOrder.trackingNumber}`);
    }
}
catch (error) {
    console.error("Error processing order : ", error.message);
}
const shippingReport = orderService.getShippingReport();
console.log(`Shipped orders : ${shippingReport.shipped.length}`);
console.log(`Pending physicak orders : ${shippingReport.pending.length}`);
const pendingPhysicalOrders = orderService.getOrdersByStatus('physical', 'pending');
pendingPhysicalOrders.forEach(order => {
    console.log(`Pending order to : ${order.shippingAddress}`);
});
