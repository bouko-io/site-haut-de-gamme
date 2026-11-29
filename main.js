// Maison Lune — comportements : en-tête, menu mobile, formulaire, animations douces.
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Année du pied de page
  const annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();

  // En-tête : fond clair dès qu'on quitte le héros
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > window.innerHeight * 0.6);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menu mobile
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu-mobile');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.querySelector('.sr').textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); });

  // Un bouton « Réserver la suite » pré-remplit la chambre
  document.querySelectorAll('[data-room]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const select = document.querySelector('select[name="chambre"]');
      if (select) select.value = btn.dataset.room;
    });
  });

  // Formulaire : pas de serveur, il ouvre un e-mail déjà rédigé.
  // Pour recevoir les demandes autrement (Formspree, Google Sheet…), demandez-le à Claude.
  const form = document.getElementById('form-resa');
  const note = form.querySelector('.form-note');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.arrivee || !d.depart || !d.nom.trim()) {
      note.textContent = 'Indiquez vos dates et votre nom.';
      note.classList.add('is-error');
      return;
    }
    if (d.depart <= d.arrivee) {
      note.textContent = 'La date de départ doit suivre la date d’arrivée.';
      note.classList.add('is-error');
      return;
    }
    note.classList.remove('is-error');
    const corps = [
      'Bonjour,', '',
      `Je souhaite réserver du ${d.arrivee} au ${d.depart}, pour ${d.voyageurs} personne(s).`,
      `Chambre : ${d.chambre}.`,
      d.message ? `\n${d.message}` : '',
      '', d.nom,
    ].join('\n');
    note.textContent = 'Votre messagerie s’ouvre avec la demande.';
    window.location.href = 'mailto:reservation@maison-lune.example?subject=' +
      encodeURIComponent('Demande de réservation — ' + d.nom) + '&body=' + encodeURIComponent(corps);
  });

  // Animations : lentes, rares, désactivées si l'utilisateur préfère moins de mouvement.
  // Si GSAP ne charge pas, tout reste visible (aucun élément n'est caché par le CSS).
  if (reduceMotion || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Héros : le titre monte ligne par ligne, la photo se pose doucement
  gsap.from('.hero-title .line > span', { yPercent: 105, duration: 1.6, ease: 'power3.out', stagger: 0.14, delay: 0.15 });
  gsap.from('.hero-img', { scale: 1.12, duration: 2.8, ease: 'power2.out' });
  gsap.from('.hero-foot', { opacity: 0, y: 24, duration: 1.4, ease: 'power2.out', delay: 0.9 });

  // Apparitions au défilement
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      opacity: 0, y: 48, duration: 1.4, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Parallaxe légère sur deux grandes images
  gsap.utils.toArray('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -6 }, {
      yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
})();
