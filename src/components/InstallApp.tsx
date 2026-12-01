import React, { useEffect, useState } from 'react';

interface InstallEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}
let pending: InstallEvent | null = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    pending = event as InstallEvent;
    window.dispatchEvent(new Event('academy-install-ready'));
  });
  window.addEventListener('appinstalled', () => {
    pending = null;
    window.dispatchEvent(new Event('academy-installed'));
  });
}

export default function InstallApp() {
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
  const [installed, setInstalled] = useState(standalone);
  const [ready, setReady] = useState(Boolean(pending));
  const [help, setHelp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    const onReady = () => setReady(Boolean(pending));
    const onInstalled = () => { setInstalled(true); setHelp(false); };
    const mode = window.matchMedia('(display-mode: standalone)');
    const onMode = () => setInstalled(standalone());
    window.addEventListener('academy-install-ready', onReady);
    window.addEventListener('academy-installed', onInstalled);
    mode.addEventListener('change', onMode);
    onReady();
    onMode();
    return () => {
      window.removeEventListener('academy-install-ready', onReady);
      window.removeEventListener('academy-installed', onInstalled);
      mode.removeEventListener('change', onMode);
    };
  }, []);
  if (installed) return null;
  const install = async () => {
    if (!pending) { setHelp(v => !v); return; }
    const event = pending;
    pending = null;
    setReady(false);
    setBusy(true);
    try {
      await event.prompt();
      const result = await event.userChoice;
      setMessage(result.outcome === 'accepted' ? 'Solicitud de instalación aceptada.' : 'Puedes instalar la academia más adelante.');
    } catch {
      setHelp(true);
    } finally { setBusy(false); }
  };
  return <section className="academy-install mt-4 text-sm">
    <button type="button" onClick={install} disabled={busy} aria-expanded={ready ? undefined : help} className="w-full min-h-11 px-4 py-3 rounded-xl border border-amber-500 font-bold text-amber-300">
      {busy ? 'Abriendo instalación…' : ready ? 'Instalar Aprende con Tan' : 'Cómo instalar la aplicación'}
    </button>
    {message && <p role="status" className="mt-2">{message}</p>}
    {help && <div className="mt-3 rounded-xl border p-3 space-y-2 text-stone-300">
      <p><strong>Android:</strong> abre la academia en Chrome y busca Instalar aplicación o Añadir a pantalla de inicio en el menú.</p>
      <p><strong>iPhone:</strong> abre en Safari, toca Compartir y selecciona Añadir a pantalla de inicio.</p>
      <p><strong>Computadora:</strong> busca la opción de instalación en la barra de direcciones o el menú de Chrome o Edge.</p>
      <p>Si ya la instalaste, abre el icono de Aprende con Tan.</p>
    </div>}
  </section>;
}
