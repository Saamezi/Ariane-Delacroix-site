// Je récupère le bouton qui ouvre et ferme le menu mobile.
const navToggle = document.querySelector('.nav-toggle');

// Je vérifie que le bouton existe avant d'ajouter une interaction.
if (navToggle) {
  // J'écoute le clic de l'utilisateur sur le bouton burger.
  navToggle.addEventListener('click', function () {
    // Je lis l'état actuel du menu pour savoir s'il est déjà ouvert.
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';

    // Je change l'état pour afficher ou masquer le menu mobile.
    navToggle.setAttribute('aria-expanded', String(!isExpanded));
  });
}
