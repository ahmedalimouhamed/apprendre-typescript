type EntityDataMap = {
    customer: Customer;
    deal: Deal;
    activity: Activity;
}

interface Customer{
    id: string;
    name: string;
}

interface Deal{
    id: number;
    amount: number;
}

interface Activity{
    id: string;
    type: string;
}

type CustomerType = EntityDataMap['customer'];
type DealType = EntityDataMap['deal'];
type ActivityType = EntityDataMap['activity'];

type CustomerArray = EntityDataMap['customer'][];
type DealArray = EntityDataMap['deal'][];
type ActivityArray = EntityDataMap['activity'][];

class Repository <T extends keyof EntityDataMap>{
    private items: EntityDataMap[T][];

    constructor(private entityType: T, initialData: EntityDataMap[T][]){
        this.items = initialData;
    }

    add(item: EntityDataMap[T]): void{
        console.log('adding ' + this.entityType + ' entity ' + item);
        this.items.push(item);
    }

    getAll(): EntityDataMap[T][]{
        console.log('getting all entities of type ', this.entityType);
        return this.items;
    }
}

const initialCustomers: Customer[] = [
    {id: 'c1', name: 'Alice'},
    {id: 'c2', name: 'Bob'},
    {id: 'c3', name: 'Charlie'},
];

const initialDeals: Deal[] = [
    {id: 1, amount: 1000},
    {id: 2, amount: 2000},
    {id: 3, amount: 3000},
];

const initialActivities: Activity[] = [
    {id: 'a1', type: 'call'},
    {id: 'a2', type: 'email'},
    {id: 'a3', type: 'meeting'},
];

const customerRepo = new Repository('customer', initialCustomers);
const dealRepo = new Repository('deal', initialDeals);
const activityRepo = new Repository('activity', initialActivities);

customerRepo.add({id: 'c4', name: 'David'});
customerRepo.add({id: 'c5', name: 'Eve'});

dealRepo.add({id: 4, amount: 4000});
dealRepo.add({id: 5, amount: 5000});

activityRepo.add({id: 'a4', type: 'call'});
activityRepo.add({id: 'a5', type: 'email'});

console.log(customerRepo.getAll());
console.log("------------")
console.log(dealRepo.getAll());
console.log("------------")
console.log(activityRepo.getAll());

