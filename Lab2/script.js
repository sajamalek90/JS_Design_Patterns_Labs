// 1- create decorator pattern 
class Teacher {
    constructor(name) {
        this.name = name;
    }

    getInfo() {
        return `Teacher: ${this.name}`;
    }
}

class TeacherDecorator {
    constructor(teacher) {
        this.teacher = teacher;
    }

    getInfo() {
        return this.teacher.getInfo();
    }
}

class SalaryDecorator extends TeacherDecorator {
    constructor(teacher, salary) {
        super(teacher);
        this.salary = salary;
    }

    getInfo() {
        return `${super.getInfo()}, Salary: ${this.salary}`;
    }
}

class NationalityDecorator extends TeacherDecorator {
    constructor(teacher, nationality) {
        super(teacher);
        this.nationality = nationality;
    }

    getInfo() {
        return `${super.getInfo()}, Nationality: ${this.nationality}`;
    }
}

class AddressDecorator extends TeacherDecorator {
    constructor(teacher, street) {
        super(teacher);
        this.street = street;
    }

    getInfo() {
        return `${super.getInfo()}, Street: ${this.street}`;
    }
}

let teacher = new Teacher("Saja");
teacher = new SalaryDecorator(teacher, 10000);
teacher = new NationalityDecorator(teacher, "Egyptian");
teacher = new AddressDecorator(teacher, "Fayoum");

console.log(teacher.getInfo());
console.log("=========================");




// 2- create proxy design pattern
class CountryService {
    getCountries() {
        console.log("Fetching from API...");
        return ["Egypt", "France", "Germany"];
    }
}

class CountryProxy {
    constructor() {
        this.service = new CountryService();
        this.cache = null;
    }

    getCountries() {
        if (this.cache) {
            console.log("Returning from Cache...");
            return this.cache;
        }

        this.cache = this.service.getCountries();
        return this.cache;
    }
}

const proxy = new CountryProxy();
console.log(proxy.getCountries());
console.log(proxy.getCountries());
console.log("=========================");




// 3- create bridge design pattern
class Device {
    increaseVolume() {}
    decreaseVolume() {}
    mute() {}
}

class TV extends Device {
    increaseVolume() { console.log("TV volume up"); }
    decreaseVolume() { console.log("TV volume down"); }
    mute() { console.log("TV muted"); }
}

class Speaker extends Device {
    increaseVolume() { console.log("Speaker volume up"); }
    decreaseVolume() { console.log("Speaker volume down"); }
}

class RemoteControl {
    constructor(device) {
        this.device = device;
    }

    increase() {
        this.device.increaseVolume();
    }

    decrease() {
        this.device.decreaseVolume();
    }
}

class AdvancedRemote extends RemoteControl {
    mute() {
        if (this.device.mute) {
            this.device.mute();
        } else {
            console.log("Mute not supported");
        }
    }
}

const tv = new TV();
const speaker = new Speaker();

const remote1 = new AdvancedRemote(tv);
remote1.increase();
remote1.mute();

const remote2 = new AdvancedRemote(speaker);
remote2.mute();
console.log("=========================");




// 4- create composite design pattern 
class LibraryItem {
    showDetails() {}
}

class Book extends LibraryItem {
    constructor(name, pages) {
        super();
        this.name = name;
        this.pages = pages;
    }

    showDetails(indent = "") {
        console.log(`${indent}Book: ${this.name}, Pages: ${this.pages}`);
    }
}

class Box extends LibraryItem {
    constructor(name) {
        super();
        this.name = name;
        this.items = [];
    }

    add(item) {
        this.items.push(item);
    }

    showDetails(indent = "") {
        console.log(`${indent}Box: ${this.name}`);
        this.items.forEach(item => item.showDetails(indent + "  "));
    }
}

const book1 = new Book("JS", 200);
const book2 = new Book("Design Patterns", 300);

const box = new Box("Programming Box");
box.add(book1);
box.add(book2);

box.showDetails();
console.log("=========================");




// 5-  Let's say you're trying to build an online store using the Facade design pattern
class InventoryManager {
    checkStock(product) {
        console.log(`Checking stock for ${product}`);
        return true;
    }
}

class PaymentManager {
    processPayment(amount) {
        console.log(`Processing payment of ${amount}`);
        return true;
    }
}

class ShippingManager {
    shipProduct(product) {
        console.log(`Shipping ${product}`);
    }
}

class OnlineStoreFacade {
    constructor() {
        this.inventory = new InventoryManager();
        this.payment = new PaymentManager();
        this.shipping = new ShippingManager();
    }

    placeOrder(product, amount) {
        if (this.inventory.checkStock(product)) {
            if (this.payment.processPayment(amount)) {
                this.shipping.shipProduct(product);
                console.log("Order completed successfully!");
            }
        }
    }
}

const store = new OnlineStoreFacade();
store.placeOrder("Laptop", 15000);
console.log("=========================");




// 6- Create a ToDo List , and specify a behavior for each State 
class TaskState {
    handle(task) {}
}

class InProgressState extends TaskState {
    handle(task) {
        console.log("Task is in progress...");
        task.setState(new ReadyForReviewState());
    }
}

class ReadyForReviewState extends TaskState {
    handle(task) {
        console.log("Task ready for review");
        task.setState(new DoneState());
    }
}

class DoneState extends TaskState {
    handle(task) {
        console.log("Task completed.");
    }
}

class Task {
    constructor() {
        this.state = new InProgressState();
    }

    setState(state) {
        this.state = state;
    }

    next() {
        this.state.handle(this);
    }
}

const task = new Task();
task.next();
task.next(); 
task.next(); 