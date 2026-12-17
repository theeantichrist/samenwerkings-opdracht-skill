class Longsleeve {
  #naam;
  #maat;
  #kleur;

  constructor(naam, maat, kleur) {
    this.#naam = naam;
    this.#maat = maat;
    this.#kleur = kleur;
  }

  getProperties() {
    return {
      naam: this.#naam,
      maat: this.#maat,
      kleur: this.#kleur
    };
  }

  pasAan() {
    const volgendeMaat = { S: "M", M: "L", L: "S" };
    this.#maat = volgendeMaat[this.#maat];
    this.#kleur += " (aangepast)";
  }
}

const longsleeves = [
  new Longsleeve("What if this all works out", "S", "chocolate sunfaded"),
  new Longsleeve("Societe Equalite", "M", "black"),
  new Longsleeve("You're so bored", "L", "phantom black"),
  new Longsleeve("NEED MONEY FOR DVN", "S", "black"),
  new Longsleeve("Numbers don't", "M", "grey sunfaded")
];

function toonOverzicht() {
  for (const longsleeve of longsleeves) {
    console.log("Kledingstuk:", longsleeve.getProperties());
  }
}

console.log("Overzicht voor aanpassing:");
toonOverzicht();

for (const longsleeve of longsleeves) {
  longsleeve.pasAan();
}

console.log("Overzicht na aanpassing:");
toonOverzicht();
