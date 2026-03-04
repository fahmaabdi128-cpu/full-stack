function Animal(name, type) {
    this.name = name;
    this.type = type;
}

Animal.prototype.speak = function() {
    console.log(this.name + " is a " + this.type);
};

let animal1 = new Animal("Simba", "Lion");
let animal2 = new Animal("Tom", "Cat");

animal1.speak();
animal2.speak();
