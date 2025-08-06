"use strict";
class Repository {
    constructor(entityType, initialData) {
        this.entityType = entityType;
        this.items = initialData;
    }
    add(item) {
        console.log('adding ' + this.entityType + ' entity ' + item);
        this.items.push(item);
    }
    getAll() {
        console.log('getting all entities of type ', this.entityType);
        return this.items;
    }
}
const initialCustomers = [
    { id: 'c1', name: 'Alice' },
    { id: 'c2', name: 'Bob' },
    { id: 'c3', name: 'Charlie' },
];
const initialDeals = [
    { id: 1, amount: 1000 },
    { id: 2, amount: 2000 },
    { id: 3, amount: 3000 },
];
const initialActivities = [
    { id: 'a1', type: 'call' },
    { id: 'a2', type: 'email' },
    { id: 'a3', type: 'meeting' },
];
const customerRepo = new Repository('customer', initialCustomers);
const dealRepo = new Repository('deal', initialDeals);
const activityRepo = new Repository('activity', initialActivities);
customerRepo.add({ id: 'c4', name: 'David' });
customerRepo.add({ id: 'c5', name: 'Eve' });
dealRepo.add({ id: 4, amount: 4000 });
dealRepo.add({ id: 5, amount: 5000 });
activityRepo.add({ id: 'a4', type: 'call' });
activityRepo.add({ id: 'a5', type: 'email' });
console.log(customerRepo.getAll());
console.log("------------");
console.log(dealRepo.getAll());
console.log("------------");
console.log(activityRepo.getAll());
