// Essai : une page HTTPS publique renvoie vers un logiciel qui attend sur http://127.0.0.1:<port>/retour.
// Seul le port et le paramètre state viennent de l'adresse ; ils sont strictement contrôlés.
// L'hôte (127.0.0.1) et le chemin (/retour) sont fixes : la page ne peut renvoyer vers aucun autre site.
document.addEventListener('DOMContentLoaded', () => {
  const p = new URLSearchParams(location.search);
  const port = p.get('port') ?? '';
  const state = p.get('state') ?? '';
  const message = document.getElementById('message');
  const lien = document.getElementById('lien');
  const portOk = /^[1-9][0-9]{3,4}$/.test(port) && Number(port) >= 1024 && Number(port) <= 65535;
  const stateOk = /^[A-Za-z0-9_-]{16,128}$/.test(state);
  if (!portOk || !stateOk) {
    message.textContent = 'Adresse invalide : rien n’est renvoyé.';
    return;
  }
  const cible = `http://127.0.0.1:${port}/retour?code=essai-sans-valeur&state=${encodeURIComponent(state)}`;
  lien.href = cible;
  lien.hidden = false;
  if (p.get('auto') === '0') {
    message.textContent = 'Retour manuel : clique sur le lien.';
    return;
  }
  message.textContent = 'Retour automatique vers le logiciel…';
  location.replace(cible);
});
