// Filtre du catalogue par occasion
// Les bouquets sont écrits dans bouquets.html : ils restent visibles sans JavaScript.
// Ce script ajoute seulement les boutons de filtre.

const zone = document.querySelector('#zone-filtres');
const filtres = document.querySelector('#filtres');
const cartes = document.querySelectorAll('#liste-bouquets > li');

function filtrer(occasion) {
  cartes.forEach((carte) => {
    const occasions = carte.dataset.occasions.split(' ');
    carte.hidden = occasion !== 'toutes' && !occasions.includes(occasion);
  });
}

function afficherFiltres(occasions) {
  const boutons = [{ id: 'toutes', libelle: 'Toutes' }, ...occasions];
  filtres.innerHTML = boutons.map((o) => `
    <button type="button" data-occasion="${o.id}"
      class="rounded-full border-2 border-framboise px-4 py-1 text-sm font-semibold text-framboise aria-pressed:bg-framboise aria-pressed:text-white"
      aria-pressed="${o.id === 'toutes'}">${o.libelle}</button>`).join('');
  zone.hidden = false;
}

filtres.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('button');
  if (!bouton) return;
  filtres.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === bouton));
  filtrer(bouton.dataset.occasion);
});

async function charger() {
  const reponse = await fetch('data/bouquets.json');
  const donnees = await reponse.json();
  afficherFiltres(donnees.occasions);
}

charger();
