// Traccia 03 · La scheda tecnica
// La consegna è nel README, alla voce "03 · La scheda tecnica".

// # I dati: sono già pronti, non cambiarli.
const lavatriceScelta = {
  marca: 'Lavapiù',
  modello: 'L800',
  capacitaKg: 8,
  giriAlMinuto: 1200,
  classeEnergetica: 'A',

};

/*
  STEPS
  1 - Preparazione: quali dati ho già e che cosa devo stampare?
  2 - Devo stampare singolarmente ogni proprietà, lo faccio col ciclo for
  3 -
*/

// # Il tuo codice

// allora per poter stampare le proprietà utilizzo il ciclo for dicendo: per ogni chiave in lavatriceScelta stampami ogni chiave
//ricorda l'elemento chiave e le parentesi []


// importante da ricordare, prima del for dichiaro una let numeroCaratteristiche che parte da 0
//lavatriceScelta.rumoritaDB = 52;
let numeroCaratteristiche = 0
for (let chiave in lavatriceScelta) {
  console.log(`${chiave}: ${lavatriceScelta[chiave]}`);
  numeroCaratteristiche++
}

// una cosa vhe mi devo ricordare è che per stampare gli elementi del ciclo devo 
// mettere il consolo.log all'interno
console.log(numeroCaratteristiche)