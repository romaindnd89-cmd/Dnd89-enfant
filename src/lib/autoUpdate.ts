/**
 * Mise à jour automatique de l'appli installée : on cherche une nouvelle version à
 * chaque retour dans l'appli (et toutes les heures), puis on recharge la page dès
 * qu'aucune histoire n'est ouverte, pour ne jamais couper une partie en cours.
 */
if ('serviceWorker' in navigator) {
  // À la toute première visite, la prise de contrôle n'est pas une mise à jour.
  let installed = Boolean(navigator.serviceWorker.controller);
  let waiting = false;

  const apply = () => {
    // .parchment-panel : le panneau de lecture d'une histoire ou du guide.
    if (!waiting || document.querySelector('.parchment-panel')) return;
    waiting = false;
    window.location.reload();
  };

  const check = () => {
    navigator.serviceWorker
      .getRegistration()
      .then((registration) => registration?.update())
      .catch(() => {
        /* hors connexion : on réessaiera plus tard */
      });
  };

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (installed) waiting = true;
    installed = true;
    apply();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') check();
  });
  window.setInterval(check, 60 * 60 * 1000);
  window.setInterval(apply, 3000);
}

export {};
