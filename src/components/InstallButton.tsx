import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

// Chrome n'envoie cet événement qu'une fois, parfois avant l'affichage de l'accueil :
// on le garde de côté dès le chargement de la page.
let pending: InstallEvent | null = null;
const listeners = new Set<() => void>();
const setPending = (event: InstallEvent | null) => {
  pending = event;
  listeners.forEach((update) => update());
};

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  setPending(e as InstallEvent);
});
window.addEventListener('appinstalled', () => setPending(null));

/** Bouton « Installer l'appli », visible seulement quand le navigateur permet l'installation. */
export default function InstallButton() {
  const [event, setEvent] = useState(pending);

  useEffect(() => {
    const update = () => setEvent(pending);
    listeners.add(update);
    update();
    return () => {
      listeners.delete(update);
    };
  }, []);

  if (!event) return null;

  const install = async () => {
    // La demande ne peut servir qu'une seule fois.
    setPending(null);
    await event.prompt();
  };

  return (
    <div className="flex justify-center mb-8 print:hidden">
      <button
        onClick={install}
        className="flex items-center gap-2 font-display font-bold text-slate-950 bg-amber-300 hover:bg-amber-200 rounded-full px-6 py-3 shadow-lg transition-colors"
      >
        <Download className="w-5 h-5" />
        Installer l'appli
      </button>
    </div>
  );
}
