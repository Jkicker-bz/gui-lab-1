const person = {
    species: 'Human',
    breathe() {
        return 'Breathing....';
    }
};

const employee = Object.create(person);

employee.company = 'Microsoft';
employee.position = 'Back-end programmer';
employee.age = 25;

const manager = Object.create(employee);

manager.department = 'Information Technology';
manager.team = [];
manager.addTeamMember = function(name) {
    this.team.push(name);
};
manager.addTeamMember('Alice');
console.log("Team (Own property):", manager.team);
console.log("Position:", manager.position); // manager inherits this from employee
console.log("Species:", manager.species); // manager inherits this from person
console.log("Method Call:", manager.breathe());

console.log("\n--- The Chain Verification ---");
console.log("manager -> employee:", Object.getPrototypeOf(manager) === employee);
console.log("employee -> person:", Object.getPrototypeOf(employee) === person);
console.log("person -> Object:", Object.getPrototypeOf(person) === Object.prototype);
console.log("Object -> null:", Object.getPrototypeOf(Object.prototype) === null);