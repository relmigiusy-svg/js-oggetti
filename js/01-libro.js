// Traccia 01 · Il libro preferito
// La consegna è nel README, alla voce "01 · Il libro preferito".

/*
  STEPS
  1 - Preparazione: come scrivo l'oggetto del libro?
  2 - Scrivo in una const libroPreferito
  3 - Poi apro le parentesi graffe e metto le proprietà
  4- poi stampo in console tutti e tre
  5- poi stampo in console uscito 69 anni fa (usa anno corrente)
  6- Autore; Italo Calvino matra le  []
  7- stampo il valore di libroPreferito.editore
*/

// # Il tuo codice
const libroPreferito = {
  titolo: 'Il barone rampante',
  autore: 'Italo Calvino',
  anno: 1957,
  pagine: 288,
}

const annoCorrente = 2026;
const annoUscita = annoCorrente - libroPreferito.anno;
console.log(`${libroPreferito.titolo} di ${libroPreferito.autore}, ${libroPreferito.anno}, ${libroPreferito.pagine} pagine`);
console.log(`Uscito ${annoUscita} anni fa`);
console.log(`Autore: ${libroPreferito['autore']}`);
// dal prossimo console.log mi aspetto un undefined
console.log(libroPreferito.editore);
console.log(libroPreferito);