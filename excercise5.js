const vehicle = {
    wheels: 4,
    describe() {
        return 'This vehicle has ${this.wheels} wheels' ;
    }
};

const car = Object.create(vehicle);

car.make = 'Porsche';
car.model = '911 GT3';
car.year = '2018';

console.log(Object.hasOwn(car, 'make')); // true
console.log(Object.hasOwn(car, 'wheels')); // false
console.log(car.wheels); // 4 (from prototype)
console.log(car.describe()); // method from vehicle