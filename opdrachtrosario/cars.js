class Car {
  #brand;
  #model;
  #year;

  constructor(brand, model, year) {
    this.#brand = brand;
    this.#model = model;
    this.#year = year;
  }

  show() {
    console.log(`Merk: ${this.#brand}, Model: ${this.#model}, Jaar: ${this.#year}`);
  }

  update() {
    this.#model += " (bijgewerkt)";
    this.#year++;
  }
}

const cars = [
  new Car("Toyota", "Corolla", 2020),
  new Car("Volkswagen", "Golf", 2019),
  new Car("Ford", "Focus", 2021),
  new Car("Tesla", "Model 3", 2022),
  new Car("BMW", "3 Serie", 2023)
];

console.log("Overzicht auto's:");
cars.forEach(car => car.show());

cars.forEach(car => car.update());

console.log("Overzicht na wijziging:");
cars.forEach(car => car.show());