/* 1Formaclic — contenu de la vitrine : réalisations, avis, tarifs, mesure d'audience.
   ==========================================================================
   C'est la seule partie à modifier. Tant qu'une liste est vide (ou un tarif à null),
   la section correspondante reste cachée : rien d'inventé ne s'affiche sur le site.
   ========================================================================== */
var VITRINE = {

  // Vos montages et réparations. Photos dans assets/realisations/ (format portrait 4:5
  // conseillé, 1080 px de large maximum, en .jpg). Les plus récentes en premier.
  // parts (facultatif) : identifiants du catalogue (js/catalogue.js), pour ouvrir la config.
  // instagram (facultatif) : lien vers le post.
  // Exemple :
  // { photo: 'pc-blanc-rgb.jpg', titre: 'PC gaming tout blanc', texte: 'Monté pour un joueur en 1440p.',
  //   parts: { cpu: 'r7-9800x3d', gpu: 'rtx5070', 'case': 'lancool216' },
  //   instagram: 'https://www.instagram.com/p/XXXXXXXX/' },
  realisations: [
  ],

  // Avis de vrais clients, avec leur accord. Prénom et initiale du nom suffisent.
  // note (facultatif) : de 1 à 5.
  // Exemple :
  // { nom: 'Julie D.', service: 'Réparation', date: '2026-11', note: 5,
  //   texte: 'PC qui ne démarrait plus, réparé en deux jours et tout m\'a été expliqué.' },
  avis: [
  ],

  // Tarifs « à partir de », en euros TTC. null = non affiché.
  tarifs: {
    montage: 70,
    reparation: 30,
    conseil: 30
  },

  // Détail des prestations, affiché en tableau sur la page Services.
  // prix : un nombre (affiché « 40 € ») ou un texte (« Offert », « Sur devis »).
  // apartir : true pour afficher « à partir de ».
  // Exemple :
  // { prestation: 'Diagnostic', prix: 'Offert', note: 'Si la réparation est faite chez nous' },
  // { prestation: 'Montage d\'un PC fourni en pièces', prix: 60, apartir: true },
  tarifsDetail: [
    { prestation: 'Diagnostic', prix: 30, note: 'Déduit du prix si vous faites faire la réparation' },
    { prestation: 'Montage d\'un PC', prix: 70, apartir: true, note: 'Pièces fournies par vous ou choisies ensemble, tests de stabilité compris' },
    { prestation: 'Montage, installation de Windows et des pilotes', prix: 90, apartir: true, note: 'Licence Windows non comprise' },
    { prestation: 'Réinstallation de Windows et des pilotes', prix: 60, note: 'Sauvegarde de vos documents comprise' },
    { prestation: 'Suppression de virus et nettoyage du système', prix: 50 },
    { prestation: 'Nettoyage complet et pâte thermique', prix: 40, note: 'Contre la surchauffe et le bruit' },
    { prestation: 'Remplacement d\'une pièce', prix: 30, apartir: true, note: 'Disque, mémoire, alimentation… Pièce en plus' },
    { prestation: 'Passage à un SSD avec transfert des données', prix: 60, apartir: true, note: 'SSD en plus' },
    { prestation: 'Conseil avant achat ou prise en main', prix: 30, note: 'Par heure' },
    { prestation: 'Config notée en live sur TikTok', prix: 'Offert' }
  ],

  // Mesure d'audience Cloudflare Web Analytics : gratuite, sans cookie, donc sans bandeau.
  // Créez un site sur dash.cloudflare.com > Web Analytics, puis collez ici le jeton (token).
  // Vous y verrez le nombre de visites et d'où elles viennent (Instagram, TikTok…).
  cloudflareToken: ''
};

(function () {
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function euros(v) {
    return typeof v === 'number' ? v.toLocaleString('fr-FR') + ' €' : esc(v);
  }
  function show(id, html) {
    var el = document.getElementById(id);
    if (!el) return null;
    var list = el.querySelector('[data-list]');
    if (list) list.innerHTML = html;
    el.hidden = false;
    return el;
  }

  // Réalisations
  if (VITRINE.realisations.length) {
    show('realisations', VITRINE.realisations.map(function (r, i) {
      var hash = r.parts ? Object.keys(r.parts).map(function (k) { return k + '=' + encodeURIComponent(r.parts[k]); }).join('&') : '';
      var links = (hash ? '<a href="configurateur.html#' + hash + '">Voir la config</a>' : '') +
        (r.instagram ? '<a href="' + esc(r.instagram) + '" target="_blank" rel="noopener noreferrer">Voir sur Instagram</a>' : '');
      return '<li class="work reveal" style="--d: ' + (i % 3) * 0.12 + 's">' +
        '<img src="assets/realisations/' + esc(r.photo) + '" alt="' + esc(r.titre) + '" loading="lazy" decoding="async" width="540" height="675">' +
        '<div class="work-body"><h3>' + esc(r.titre) + '</h3>' +
        (r.texte ? '<p>' + esc(r.texte) + '</p>' : '') +
        (links ? '<div class="work-links">' + links + '</div>' : '') +
        '</div></li>';
    }).join(''));
  }

  // Avis
  if (VITRINE.avis.length) {
    show('avis', VITRINE.avis.map(function (a, i) {
      var stars = a.note ? '<span class="stars" role="img" aria-label="Note : ' + a.note + ' sur 5">' +
        '★★★★★'.slice(0, a.note) + '<span>' + '★★★★★'.slice(a.note) + '</span></span>' : '';
      var date = a.date ? new Date(a.date + (a.date.length === 7 ? '-15' : '') + 'T12:00:00')
        .toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : '';
      return '<li class="review reveal" style="--d: ' + (i % 3) * 0.12 + 's">' + stars +
        '<blockquote>« ' + esc(a.texte) + ' »</blockquote>' +
        '<p class="review-who"><strong>' + esc(a.nom) + '</strong>' +
        [a.service, date].filter(Boolean).map(function (s) { return ' · ' + esc(s); }).join('') + '</p></li>';
    }).join(''));
  }

  // Tarifs « à partir de » sous chaque service
  Object.keys(VITRINE.tarifs).forEach(function (k) {
    var v = VITRINE.tarifs[k];
    var el = document.getElementById('prix-' + k);
    if (el && v != null) { el.innerHTML = 'À partir de <strong>' + euros(v) + '</strong>'; el.hidden = false; }
  });

  // Tableau des tarifs
  if (VITRINE.tarifsDetail.length) {
    show('tarifs', VITRINE.tarifsDetail.map(function (t) {
      return '<tr><th scope="row">' + esc(t.prestation) +
        (t.note ? '<span>' + esc(t.note) + '</span>' : '') + '</th>' +
        '<td>' + (t.apartir ? '<small>à partir de</small> ' : '') + euros(t.prix) + '</td></tr>';
    }).join(''));
  }

  // Mesure d'audience
  if (VITRINE.cloudflareToken) {
    var s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: VITRINE.cloudflareToken }));
    document.head.appendChild(s);
  }
})();
