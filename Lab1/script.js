// 1-Create different student types using a Factory
class Student {
    constructor(name, level) {
        this.name = name;
        this.level = level;
    }

    getInfo() {
        return `${this.name} is a ${this.level} student`;
    }
}

class SchoolStudent extends Student {
    constructor(name) {
        super(name, "School");
        this.type = "Regular School Student";
    }
}

class UniversityStudent extends Student {
    constructor(name) {
        super(name, "University");
        this.type = "University Student";
    }
}

class StudentFactory {
    static createStudent(type, name) {
        switch (type) {
            case "school":
                return new SchoolStudent(name);
            case "university":
                return new UniversityStudent(name);
            default:
                throw new Error("Invalid student type");
        }
    }
}

const s1 = StudentFactory.createStudent("school", "Saja");
console.log(s1.getInfo());
const s2 = StudentFactory.createStudent("university", "Ahmed");
console.log(s2.getInfo());
console.log("=============================");




// 2- Using Singleton Design Pattern , let's create a counter 
class Counter {
    constructor() {
        if (Counter.instance) {
            return Counter.instance;
        }

        this.count = 0;
        Counter.instance = this;
    }

    increment() {
        this.count++;
    }

    getCount() {
        return this.count;
    }
}

const counter1 = new Counter();
const counter2 = new Counter();
counter1.increment();
counter2.increment();
console.log(counter1.getCount()); 
console.log(counter1 === counter2); 
console.log("=============================");




// Create new Document from existing Document by cloning them (Prototype pattern)
class Document {
    constructor(header, footer, pages, text) {
        this.header = header;
        this.footer = footer;
        this.pages = pages;
        this.text = text;
    }

    clone() {
        return new Document(
            this.header,
            this.footer,
            this.pages,
            this.text
        );
    }
}

const originalDoc = new Document("Company Header", "Page Footer", 10, "Confidential Report");
console.log(originalDoc);

const clonedDoc = originalDoc.clone();
clonedDoc.text = "Modified Report";
console.log(clonedDoc);
console.log("=============================");




// Create a PizzaBuilder
class Pizza {
    constructor() {
        this.size = null;
        this.cheese = false;
        this.pepperoni = false;
        this.mushrooms = false;
    }
}

class PizzaBuilder {
    constructor() {
        this.pizza = new Pizza();
    }

    setSize(size) {
        this.pizza.size = size;
        return this;
    }

    addCheese() {
        this.pizza.cheese = true;
        return this;
    }

    addPepperoni() {
        this.pizza.pepperoni = true;
        return this;
    }

    addMushrooms() {
        this.pizza.mushrooms = true;
        return this;
    }

    build() {
        return this.pizza;
    }
}

const pizza = new PizzaBuilder().setSize("Large").addCheese().addPepperoni().build();
console.log(pizza);