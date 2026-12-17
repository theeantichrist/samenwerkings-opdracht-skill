class Longsleeve {
  #naam;
  #maat;
  #kleur;
  #merk;
  #prijs;

  constructor(naam, maat, kleur, merk, prijs) {
    this.#naam = naam;
    this.#maat = maat;
    this.#kleur = kleur;
    this.#merk = merk;
    this.#prijs = prijs;
  }

  getProperties() {
    return {
      naam: this.#naam,
      maat: this.#maat,
      kleur: this.#kleur,
      merk: this.#merk,
      prijs: this.#prijs
    };
  }

  setMerk(merk) {
    this.#merk = merk;
  }

  setPrijs(prijs) {
    this.#prijs = prijs;
  }

  pasAan() {
    const volgendeMaat = { S: "M", M: "L", L: "S" };
    this.#maat = volgendeMaat[this.#maat];
    this.#kleur += " (aangepast)";
  }
}

const longsleeves = [
  new Longsleeve("What if this all works out", "S", "chocolate sunfaded", "Gucci", 29.99),
  new Longsleeve("Societe Equalite", "M", "black", "Versace", 29.99),
  new Longsleeve("You're so bored", "L", "phantom black", "Supreme", 39.99),
  new Longsleeve("NEED MONEY FOR DVN", "S", "black", "Temu", 24.99),
  new Longsleeve("Numbers don't", "M", "grey sunfaded", "H&M", 34.99)
];

function toonOverzicht() {
  const overzicht = longsleeves.map((longsleeve) =>
    longsleeve.getProperties()
  );

  console.table(overzicht);
}

console.log("Overzicht voor aanpassing:");
toonOverzicht();

for (const longsleeve of longsleeves) {
  longsleeve.pasAan();
}

console.log("Overzicht na aanpassing:");
toonOverzicht();
