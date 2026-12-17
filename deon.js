
class Sneaker {
  #model;
  #kleur;
  #prijs;

  constructor(model, kleur, prijs) {
    this.#model = model;
    this.#kleur = kleur;
    this.#prijs = prijs;
  }

  toonInfo() {
    console.log(this.#model + ", " + this.#kleur + ", " + this.#prijs + " euro");
  }

  veranderKleur(nieuweKleur) {
    this.#kleur = nieuweKleur;
  }

  veranderPrijs(nieuwePrijs) {
    this.#prijs = nieuwePrijs;
  }
}

const sneakers = [
  new Sneaker("Nike Air Force 1", "wit", 120),
  new Sneaker("Adidas Samba", "zwart", 110),
  new Sneaker("New Balance 550", "groen", 130),
  new Sneaker("Puma Suede", "blauw", 85),
  new Sneaker("Converse Chuck 70", "rood", 95)
];

console.log("VOOR het aanpassen:");
for (let sneaker of sneakers) {
  sneaker.toonInfo();
}

for (let sneaker of sneakers) {
  sneaker.veranderKleur("geel");
  sneaker.veranderPrijs(50);
}

console.log("NA het aanpassen:");
for (let sneaker of sneakers) {
  sneaker.toonInfo();
}
