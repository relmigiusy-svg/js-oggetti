// Traccia 02 · Il profilo che cambia
// La consegna è nel README, alla voce "02 · Il profilo che cambia".

// # I dati: sono già pronti, non cambiarli.
const profiloUtente = {
  nome: 'Giulia',
  citta: 'Torino',
  telefono: '333 1234567',
  annoIscrizione: 2024,
};

/*
  STEPS
  1 - Preparazione: quali dati ho già e che cosa devo stampare?
  2 - Stampo Giulia vive a Torino, telefono 333 1234567, con i valori letti da profiloUtente.
  3 - la città cambia valore, si aggiunge la proprietà mail, si toglie la proprietà telefono
  4- stampo Giulia vive a Bologna, email giulia@esempio.it, poi il valore di profiloUtente.telefono, poi l'oggetto intero.
*/

// # Il tuo codice

console.log(`${profiloUtente.nome} vive a ${profiloUtente.citta}, telefono ${profiloUtente.telefono}`);

profiloUtente.citta = "Bologna";
profiloUtente.email = "giulia@esempio.it";
delete profiloUtente.telefono;

console.log(`${profiloUtente.nome} vive a ${profiloUtente.citta}, email ${profiloUtente.email}`);
console.log(profiloUtente.telefono); //esce undefined perchè abbiamo eliminato il telefono
console.log(profiloUtente);