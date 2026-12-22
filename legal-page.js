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

  // ---- Slidebar : mêmes éléments que sur le site (fenêtre accessible : focus piégé, page inerte, Échap, glissement) ----
  var menuBtn = document.getElementById('menuBtn');
  var overlay = document.getElementById('slideOverlay');
  var panel = document.getElementById('slidebar');
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var opener = null, inerted = [];

  // Logo, nom, année, réseaux sociaux (seulement ceux renseignés), WhatsApp, compteur de la sélection
  var mark = document.querySelector('header .brand svg');
  if (mark) document.getElementById('slideLogo').appendChild(mark.cloneNode(true));
  document.getElementById('slideBrand').textContent = cfg.nomCommercial || 'Klinic Studio';
  document.getElementById('slideYear').textContent = new Date().getFullYear();
  var nets = cfg.reseaux || {};
  var labels = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };
  var box = document.getElementById('slideSocial');
  Object.keys(labels).forEach(function(k){
    var url = String(nets[k] || '');
    if (!/^https:\/\//.test(url)) return;
    var a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = labels[k];
    box.appendChild(a);
  });
  box.hidden = box.children.length === 0;
  var slideWa = document.getElementById('slideWa');
  if (slideWa && cfg.whatsapp) slideWa.href = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent("Bonjour Klinic Studio, j'ai une question.");
  try {
    var fav = JSON.parse(localStorage.getItem('ks_favoris_v1') || '[]');
    document.getElementById('slideSelCount').textContent = Array.isArray(fav) ? fav.length : 0;
  } catch(e){}

  function focusables(){
    return Array.prototype.filter.call(panel.querySelectorAll(FOCUSABLE), function(el){
      return !el.hidden && !el.closest('[hidden]') && el.getClientRects().length > 0;
    });
  }
  function openPanel(){
    if (overlay.classList.contains('open')) return;
    opener = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add('nav-open');
    document.body.style.overflow = 'hidden';
    menuBtn.setAttribute('aria-expanded', 'true');
    inerted = [];
    Array.prototype.forEach.call(document.body.children, function(el){
      if (el === overlay || /^(SCRIPT|STYLE|LINK)$/.test(el.tagName) || el.inert) return;
      el.inert = true; inerted.push(el);
    });
    requestAnimationFrame(function(){ overlay.classList.add('open'); });
    setTimeout(function(){ (focusables()[0] || panel).focus({ preventScroll: true }); }, 0);
  }
  function closePanel(){
    overlay.classList.remove('open');
    document.body.classList.remove('nav-open');
    document.body.style.overflow = ''; // le défilement de la page est toujours rendu
    menuBtn.setAttribute('aria-expanded', 'false');
    inerted.forEach(function(el){ el.inert = false; });
    inerted = [];
    if (opener && opener.isConnected && opener.focus) opener.focus({ preventScroll: true });
    setTimeout(function(){ if (!overlay.classList.contains('open')) overlay.hidden = true; }, 320);
  }
  if (menuBtn && overlay && panel){
    menuBtn.addEventListener('click', openPanel);
    document.getElementById('slideClose').addEventListener('click', closePanel);
    overlay.addEventListener('click', function(e){ if (e.target === overlay) closePanel(); });
    panel.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closePanel); });
    document.addEventListener('keydown', function(e){
      if (!overlay.classList.contains('open')) return;
      if (e.key === 'Escape'){ e.preventDefault(); closePanel(); return; }
      if (e.key === 'Tab'){
        var f = focusables();
        if (!f.length){ e.preventDefault(); panel.focus(); return; }
        var first = f[0], last = f[f.length - 1], cur = document.activeElement;
        if (e.shiftKey && (cur === first || cur === panel)){ e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && cur === last){ e.preventDefault(); first.focus(); }
      }
    });
    var sw = null;
    panel.addEventListener('touchstart', function(e){ var t = e.touches[0]; sw = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null; }, { passive: true });
    panel.addEventListener('touchend', function(e){
      if (!sw) return;
      var t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y; sw = null;
      if (dx > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) closePanel();
    }, { passive: true });
  }
})();
