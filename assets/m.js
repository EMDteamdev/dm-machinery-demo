/* Maquettes D.M. Machinery — comportements communs aux directions A, B et C.
   Les données viennent de l'ancien site dmmachinery.ca et de la page Facebook du client. */
(() => {
  const IMG = '../assets/img/';
  const BESOINS = [
    { id: 'epandre', nom: 'Épandre', phrase: 'Épandeurs Galva et Alumina, rampe basse de 35 pi, réservoirs montés sur camion.', img: 'epandeur-alumina-6200.jpg', pos: '38% 50%', alt: 'Épandeur DM Alumina 6200 à quatre essieux', produits: ['Épandeur Galva', 'Épandeur Alumina', 'Rampe d’épandage basse', 'Réservoir sur camion'] },
    { id: 'pomper', nom: 'Brasser et pomper', phrase: 'Pompes à lisier pour fosses et lagunes, du brassage jusqu’au chargement.', img: 'pompe-lagune-jet.jpg', pos: '58% 50%', alt: 'Pompe lagune DM qui brasse une fosse', produits: ['Pompe lagune', 'Pompe 3 points', 'Pompe de transfert', 'Pompe verticale'] },
    { id: 'sol', nom: 'Travailler le sol', phrase: 'DM-Air et incorporateurs : décompacter, aérer et incorporer le lisier en un passage.', img: 'dmair-champ-mais.jpg', pos: '52% 50%', alt: 'DM-Air au travail dans un retour de maïs', produits: ['DM-Air', 'DM-Air HD', 'Incorporateur', 'Picotteuse'] },
    { id: 'transporter', nom: 'Transporter', phrase: 'Boîte de transport et châssis à roues directionnelles pour le grain, le foin, la terre ou la neige.', img: 'transporteur-galva-ciel.jpg', pos: '45% 50%', alt: 'Transporteur DM Galva à quatre essieux', produits: ['Transporteur à grains', 'Remorque-châssis', 'Attache à boule'] },
  ];
  const HISTOIRE = [
    [1978, 'DM commence à fabriquer de l’équipement agricole.'],
    [1984, 'Pompe à purin munie d’une vis : premier brevet.'],
    [1990, 'Premier épandeur à six roues directionnelles, breveté.'],
    [1992, 'Incorporateur à purin avec sarcleur pour le maïs, breveté.'],
    [1994, 'Inauguration de l’usine de Saint-Simon, au bord de l’autoroute 20.'],
    [1997, 'Premier épandeur à réservoir en sections boulonnées.'],
    [1999, 'Le réservoir boulonné galvanisé arrive sur le marché.'],
    [2002, 'Rampe d’épandage à basse pression, pour réduire les odeurs.'],
    [2007, 'Châssis redessiné : plus léger, plus maniable, aussi robuste.'],
    [2009, 'Pompe 3 points pour le brassage et le chargement.'],
    [2011, 'Premier épandeur DM à réservoir en aluminium.'],
  ];
  const GALERIE = [
    ['dmair-jcb-chaume.jpg', 'DM-Air derrière un tracteur dans le chaume'],
    ['transporteur-leve-expo.jpg', 'Transporteur DM levé pendant une exposition agricole'],
    ['dmair-disques-etoiles.jpg', 'Disques étoiles du DM-Air'],
    ['pompe-lagune-tuyau.jpg', 'Pompe lagune DM et son tuyau de chargement'],
    ['dmair-turbo4-champ.jpg', 'DM-Air Turbo 4 dans un champ fraîchement travaillé'],
    ['transporteur-galva-profil.jpg', 'Transporteur Galva vu de profil'],
    ['dmair-fendt-bord-champ.jpg', 'DM-Air au bord d’un champ au printemps'],
    ['dmair-eco-sur-fardier.jpg', 'DM-Air Eco prêt pour la livraison'],
    ['dmair-turbo-large.jpg', 'DM-Air de grande largeur dans le chaume'],
  ];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content; };

  /* Besoins : grandes images avec sous-catégories qui préremplissent la soumission */
  $$('[data-besoins]').forEach((el) => {
    el.append(h(BESOINS.map((b) => `
      <article class="besoin" data-id="${b.id}">
        <img src="${IMG}${b.img}" alt="${b.alt}" loading="lazy" style="object-position:${b.pos}">
        <div class="besoin-txt">
          <h3>${b.nom}</h3>
          <p>${b.phrase}</p>
          <ul>${b.produits.map((p) => `<li><a href="#soumission" data-besoin="${b.id}" data-produit="${p}">${p}<span aria-hidden="true">→</span></a></li>`).join('')}</ul>
        </div>
      </article>`).join('')));
  });

  /* Histoire */
  $$('[data-histoire]').forEach((el) => {
    el.append(h(HISTOIRE.map(([an, txt]) => `<li class="jalon"><span class="an">${an}</span><span class="fait">${txt}</span></li>`).join('')));
  });

  /* Bande de photos : défile seule, en boucle */
  $$('[data-galerie]').forEach((el) => {
    const une = GALERIE.map(([f, alt]) => `<figure><img src="${IMG}${f}" alt="${alt}" loading="lazy"></figure>`).join('');
    el.append(h(`<div class="piste">${une}${une.replaceAll('alt="', 'aria-hidden="true" alt="')}</div>`));
  });

  /* Soumission par étapes (simulée dans la maquette : rien n'est envoyé) */
  const zone = $('[data-soumission]');
  if (zone) {
    zone.append(h(`
      <div class="som">
        <form class="som-form" novalidate>
          <ol class="som-etapes" aria-label="Étapes de la demande">
            <li class="actif">Votre besoin</li><li>La machine</li><li>Vos coordonnées</li>
          </ol>
          <fieldset class="som-pan actif" data-pan="0">
            <legend>Que voulez-vous faire?</legend>
            <div class="som-tuiles">${BESOINS.map((b) => `
              <button type="button" class="tuile" data-val="${b.id}"><img src="${IMG}${b.img}" alt="" style="object-position:${b.pos}"><span>${b.nom}</span></button>`).join('')}
            </div>
          </fieldset>
          <fieldset class="som-pan" data-pan="1">
            <legend data-q>Quelle machine vous intéresse?</legend>
            <div class="som-puces" data-produits></div>
            <p class="som-sous">Vous planifiez votre achat pour quand?</p>
            <div class="som-puces" data-delai>${['D’ici 1 mois', 'D’ici 3 mois', 'D’ici 6 mois', 'D’ici 12 mois'].map((d) => `<button type="button" class="puce" data-val="${d}">${d}</button>`).join('')}</div>
            <div class="som-nav"><button type="button" class="lien-retour" data-vers="0">Retour</button><button type="button" class="btn btn-1" data-vers="2">Continuer</button></div>
          </fieldset>
          <fieldset class="som-pan" data-pan="2">
            <legend>À qui envoie-t-on le prix?</legend>
            <div class="som-champs">
              <label>Nom<input name="nom" autocomplete="name" required></label>
              <label>Téléphone<input name="tel" type="tel" inputmode="tel" autocomplete="tel" required></label>
              <label>Courriel<input name="courriel" type="email" autocomplete="email"></label>
              <label>Ferme et municipalité<input name="ferme" autocomplete="organization"></label>
            </div>
            <div class="som-nav"><button type="button" class="lien-retour" data-vers="1">Retour</button><button type="submit" class="btn btn-1">Envoyer ma demande</button></div>
            <p class="som-note">En envoyant la demande, vous acceptez que DM vous réponde par téléphone ou par courriel. <a href="#">Politique de confidentialité</a></p>
          </fieldset>
          <div class="som-merci" hidden>
            <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="M19 33l9 9 17-19"/></svg>
            <h3>Demande prête à partir.</h3>
            <p>Dans la maquette, rien n’est envoyé. Sur le vrai site, DM reçoit la demande et vous rappelle.</p>
          </div>
        </form>
        <aside class="som-recap" aria-live="polite">
          <img data-r-img src="${IMG}${BESOINS[2].img}" alt="">
          <div class="som-recap-txt">
            <p class="som-recap-titre">Votre demande</p>
            <dl>
              <div><dt>Besoin</dt><dd data-r="besoin">À choisir</dd></div>
              <div><dt>Machine</dt><dd data-r="produit">À choisir</dd></div>
              <div><dt>Échéancier</dt><dd data-r="delai">À préciser</dd></div>
            </dl>
            <p class="som-recap-tel">Plus simple de vive voix? <a href="tel:18887982922">1 888 798-2922</a></p>
          </div>
        </aside>
      </div>`));
    const etat = { besoin: null, produit: null, delai: null };
    const pans = $$('.som-pan', zone), etapes = $$('.som-etapes li', zone);
    const aller = (n) => {
      pans.forEach((p, i) => p.classList.toggle('actif', i === n));
      etapes.forEach((e, i) => { e.classList.toggle('actif', i === n); e.classList.toggle('fait', i < n); });
    };
    const maj = () => {
      const b = BESOINS.find((x) => x.id === etat.besoin);
      $('[data-r="besoin"]', zone).textContent = b ? b.nom : 'À choisir';
      $('[data-r="produit"]', zone).textContent = etat.produit || 'À choisir';
      $('[data-r="delai"]', zone).textContent = etat.delai || 'À préciser';
      if (b) { const im = $('[data-r-img]', zone); im.src = IMG + b.img; im.style.objectPosition = b.pos; }
      $$('.tuile', zone).forEach((t) => t.classList.toggle('choisi', t.dataset.val === etat.besoin));
      $$('[data-produits] .puce', zone).forEach((t) => t.classList.toggle('choisi', t.dataset.val === etat.produit));
      $$('[data-delai] .puce', zone).forEach((t) => t.classList.toggle('choisi', t.dataset.val === etat.delai));
    };
    const choisirBesoin = (id, produit) => {
      const b = BESOINS.find((x) => x.id === id); if (!b) return;
      etat.besoin = id; etat.produit = produit || null;
      $('[data-q]', zone).textContent = `${b.nom} : quelle machine vous intéresse?`;
      const box = $('[data-produits]', zone); box.textContent = '';
      box.append(h(b.produits.concat('Je ne sais pas encore').map((p) => `<button type="button" class="puce" data-val="${p}">${p}</button>`).join('')));
      maj(); aller(1);
    };
    zone.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.classList.contains('tuile')) choisirBesoin(t.dataset.val);
      else if (t.closest('[data-produits]')) { etat.produit = t.dataset.val; maj(); }
      else if (t.closest('[data-delai]')) { etat.delai = t.dataset.val; maj(); }
      else if (t.dataset.vers) aller(+t.dataset.vers);
    });
    $('.som-form', zone).addEventListener('submit', (e) => {
      e.preventDefault();
      pans.forEach((p) => p.classList.remove('actif'));
      $('.som-etapes', zone).hidden = true; $('.som-merci', zone).hidden = false;
    });
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-besoin]'); if (!a) return;
      choisirBesoin(a.dataset.besoin, a.dataset.produit);
    });
  }

  /* Bascule épandeur / transporteur sur le même châssis */
  $$('[data-bascule]').forEach((box) => {
    const btns = $$('[data-vue]', box);
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', x === b));
      box.dataset.etat = b.dataset.vue;
    }));
  });

  /* Révélations au défilement, compteurs, jalons */
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((entrees) => entrees.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('vu'); io.unobserve(en.target);
    if (en.target.dataset.compte) {
      const fin = +en.target.dataset.compte, t0 = performance.now(), dur = reduit ? 0 : 1400, de = +(en.target.dataset.de || 0);
      const pas = (t) => { const k = dur ? Math.min(1, (t - t0) / dur) : 1; en.target.textContent = Math.round(de + (fin - de) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(pas); };
      requestAnimationFrame(pas);
    }
  }), { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  $$('.rev, [data-compte], .jalon').forEach((el, i) => { if (el.classList.contains('jalon')) el.style.setProperty('--i', i % 12); io.observe(el); });

  /* Vidéos : un seul fichier par écran, plus léger sur téléphone */
  $$('video[data-film]').forEach((v) => {
    const mobile = matchMedia('(max-width: 760px)').matches;
    v.src = `../assets/video/${v.dataset.film}-${mobile ? '720' : '1440'}.mp4`;
    v.muted = true; v.playsInline = true;
    if (!reduit) { const jouer = () => v.play().catch(() => {}); jouer(); addEventListener('touchstart', jouer, { once: true, passive: true }); }
  });

  /* En-tête : fond plein après le premier écran */
  const tete = $('[data-tete]');
  if (tete) { const s = document.createElement('div'); s.style.cssText = 'position:absolute;top:70vh;height:1px;width:1px'; document.body.prepend(s); new IntersectionObserver(([e]) => tete.classList.toggle('plein', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(s); }
  const burger = $('[data-burger]');
  if (burger) burger.addEventListener('click', () => { const o = document.body.classList.toggle('menu-ouvert'); burger.setAttribute('aria-expanded', o); });
  $$('.menu a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('menu-ouvert')));

  /* Carte réelle (OpenStreetMap), sans piéger le défilement */
  const carte = $('[data-carte]');
  if (carte && window.L) {
    const pos = [45.6903054, -72.8080313];
    const m = L.map(carte, { scrollWheelZoom: false, dragging: !matchMedia('(pointer: coarse)').matches, zoomControl: true }).setView(pos, 11);
    carte.classList.add('carte-' + carte.dataset.carte);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© les contributeurs d’OpenStreetMap', maxZoom: 18 }).addTo(m);
    L.marker(pos, { icon: L.divIcon({ className: 'repere', html: '<img src="../assets/logo-dm.png" alt="DM Machinery" width="76" height="50" style="width:76px;height:50px;max-width:none">', iconSize: [76, 50], iconAnchor: [38, 50] }) }).addTo(m);
  }
})();
