/* Pages légales : remplit les valeurs depuis legal-config.js, active le menu mobile.
   Aucune donnée n'est envoyée ni stockée par ce script. */
(function(){
  var cfg = window.KS_CONFIG || {};
  var MARK = '[À ' + 'COMPLÉTER]';

  function get(path){
    return path.split('.').reduce(function(o, k){ return (o && o[k] !== undefined) ? o[k] : undefined; }, cfg);
  }
  function isTodo(text){ return String(text).indexOf(MARK) !== -1; }

  // Valeurs du fichier de configuration
  document.querySelectorAll('[data-cfg]').forEach(function(el){
    var v = get(el.getAttribute('data-cfg'));
    el.textContent = (v === undefined || v === null || v === '') ? MARK : String(v);
    if (isTodo(el.textContent)) el.classList.add('cfg-todo');
  });

  // Adresse email cliquable
  document.querySelectorAll('[data-cfg-mailto]').forEach(function(el){
    var v = String(cfg.email || '');
    if (v.indexOf('@') !== -1 && !isTodo(v)){ el.href = 'mailto:' + v; el.textContent = v; }
    else { el.removeAttribute('href'); el.textContent = MARK; el.classList.add('cfg-todo'); }
  });

  // Téléphone cliquable
  document.querySelectorAll('[data-cfg-tel]').forEach(function(el){
    el.textContent = cfg.telephone || MARK;
    if (cfg.telephoneLien) el.href = 'tel:' + cfg.telephoneLien;
  });

  // Liste des services tiers
  var ul = document.getElementById('cfgServices');
  if (ul && Array.isArray(cfg.services)){
    cfg.services.forEach(function(s){
      var li = document.createElement('li');
      var strong = document.createElement('strong');
      strong.textContent = s.nom;
      li.appendChild(strong);
      li.appendChild(document.createTextNode(' : ' + s.usage + '.'));
      ul.appendChild(li);
    });
  }

  // En-tête et pied de page (mêmes éléments que le site)
  var wa = document.getElementById('waHeaderBtn');
  if (wa && cfg.whatsapp) wa.href = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent("Bonjour Klinic Studio, j'ai une question.");
  var fp = document.getElementById('footerPhone');
  if (fp){ fp.textContent = cfg.telephone || ''; if (cfg.telephoneLien) fp.href = 'tel:' + cfg.telephoneLien; }

  var header = document.getElementById('siteHeader');
  function onScroll(){ if (header) header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById('burgerBtn');
  var mobileNav = document.getElementById('mobileNav');
  var overlay = document.getElementById('mobileOverlay');
  var closeBtn = document.getElementById('mobileClose');
  function openMobile(){
    mobileNav.classList.add('open'); overlay.classList.add('open'); burger.setAttribute('aria-expanded', 'true');
  }
  function closeMobile(){
    mobileNav.classList.remove('open'); overlay.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
  }
  if (burger && mobileNav && overlay){
    burger.addEventListener('click', openMobile);
    overlay.addEventListener('click', closeMobile);
    if (closeBtn) closeBtn.addEventListener('click', closeMobile);
    mobileNav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closeMobile); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeMobile(); });
  }
})();
