// Filtre du catalogue par occasion
// Les bouquets et les boutons sont écrits dans bouquets.html.
// Ce script masque les cartes qui ne correspondent pas à l'occasion choisie.

const filtres = document.querySelector('#filtres');
const cartes = document.querySelectorAll('#liste-bouquets > li');

function filtrer(occasion) {
  cartes.forEach((carte) => {
    const occasions = carte.dataset.occasions.split(' ');
    carte.hidden = occasion !== 'toutes' && !occasions.includes(occasion);
  });
}

filtres.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('button');
  if (!bouton) return;
  filtres.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === bouton));
  filtrer(bouton.dataset.occasion);
});
