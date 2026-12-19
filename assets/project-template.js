(function(){
var p=window.NS_CUSTOM_PROJECT||{},SITE='https://mrlion303.github.io/NegativeStudiosWeb/';
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function nav(){return '<header class="nav"><div class="container nav-inner"><a class="brand" href="'+SITE+'index.html"><img src="'+SITE+'assets/media/brand-logo.webp" alt="NegativeStudios"><span>NegativeStudios</span></a><nav class="nav-links"><a href="'+SITE+'index.html">Inicio</a><a class="active" href="'+SITE+'proyectos.html">Proyectos</a><a href="'+SITE+'anuncios.html">Anuncios</a><a href="'+SITE+'equipo.html">Equipo</a><a href="'+SITE+'acerca.html">Nosotros</a></nav><a class="client-download" href="'+SITE+'descargar.html">Descargar Negative Client</a></div></header>'}
function footer(){return `<footer class="ns-site-footer">
  <div class="ns-footer-shell">
    <div class="ns-footer-main">
      <a class="ns-footer-brand" href="${SITE}index.html" aria-label="NegativeStudios, inicio"><img src="${SITE}assets/media/brand-logo.webp" alt=""><span><b>NEGATIVE</b><br>STUDIOS<sup>®</sup></span></a>
      <div class="ns-footer-column"><h4>NOSOTROS</h4><a href="${SITE}acerca.html">Sobre nosotros</a><a href="${SITE}colaboradores.html">Colaboradores</a><a href="${SITE}contacto.html">Contacto</a></div>
      <div class="ns-footer-column"><h4>LEGAL</h4><a href="${SITE}legal.html#terminos">Términos &amp;<br>Condiciones</a><a href="${SITE}legal.html#privacidad">Política de<br>Privacidad</a></div>
      <div class="ns-footer-column"><h4>COMMUNITY</h4><a href="https://discord.gg/nKxBA7qzAU" target="_blank" rel="noreferrer">Discord</a></div>
    </div>
    <div class="ns-footer-divider"></div>
    <div class="ns-footer-bottom">
      <p>© Todos los derechos reservados. <a href="${SITE}index.html">NegativeStudios</a>. Vigente desde 2022.</p>
      <nav class="ns-footer-socials" aria-label="Redes sociales">
        <a href="https://www.youtube.com/@NegativeStudios" target="_blank" rel="noreferrer" title="YouTube" aria-label="YouTube"><img src="https://cdn.simpleicons.org/youtube/ffffff" alt="" loading="lazy"></a>
        <a href="https://x.com/StudiosNegative" target="_blank" rel="noreferrer" title="X" aria-label="X"><img src="https://cdn.simpleicons.org/x/ffffff" alt="" loading="lazy"></a>
        <a href="https://www.patreon.com/NegativeStudios" target="_blank" rel="noreferrer" title="Patreon" aria-label="Patreon"><img src="https://cdn.simpleicons.org/patreon/ffffff" alt="" loading="lazy"></a>
        <a href="https://discord.gg/nKxBA7qzAU" target="_blank" rel="noreferrer" title="Discord" aria-label="Discord"><img src="https://cdn.simpleicons.org/discord/ffffff" alt="" loading="lazy"></a>
        <a href="https://www.instagram.com/negativestudios/" target="_blank" rel="noreferrer" title="Instagram" aria-label="Instagram"><img src="https://cdn.simpleicons.org/instagram/ffffff" alt="" loading="lazy"></a>
        <a href="https://open.spotify.com/search/NegativeStudios" target="_blank" rel="noreferrer" title="Spotify" aria-label="Spotify"><img src="https://cdn.simpleicons.org/spotify/ffffff" alt="" loading="lazy"></a>
        <a href="https://www.facebook.com/NegativeStudios" target="_blank" rel="noreferrer" title="Facebook" aria-label="Facebook"><img src="https://cdn.simpleicons.org/facebook/ffffff" alt="" loading="lazy"></a>
        <a href="https://www.roblox.com/search/groups?keyword=NegativeStudios" target="_blank" rel="noreferrer" title="Roblox" aria-label="Roblox"><img src="https://cdn.simpleicons.org/roblox/ffffff" alt="" loading="lazy"></a>
      </nav>
    </div>
  </div>
</footer>`}
function render(){if(!document.querySelector('link[href*="footer.css"]')){var fl=document.createElement('link');fl.rel='stylesheet';fl.href=SITE+'assets/footer.css?v=20261219-interior-hierarchy';document.head.appendChild(fl)}document.title=(p.title||'Proyecto')+' — NegativeStudios';document.body.insertAdjacentHTML('afterbegin',nav());document.querySelector('#projectPage').innerHTML='<section class="project-shell-title"><div class="container"><div class="nmc-breadcrumb"><a href="'+SITE+'proyectos.html">Proyectos</a><span>›</span><span>'+esc(p.title)+'</span></div><span class="eyebrow">'+esc(p.label||'Proyecto')+'</span><h1 class="display nmc-title">'+esc(p.title)+'</h1><p class="lead project-template-description">'+esc(p.description||'Nueva experiencia de NegativeStudios.')+'</p></div></section><section class="project-media-band"><div class="container"><div class="project-media-frame">'+(p.image?'<img src="'+esc(p.image)+'" alt="Portada de '+esc(p.title)+'">':'')+'<div class="project-media-caption"><span class="pill">'+esc(p.label||'Proyecto')+'</span></div></div></div></section><section class="section nmc-content-wrap project-shell-content"><div class="container nmc-layout"><article class="nmc-copy"><section class="nmc-section"><h2 class="nmc-section-title">Sobre el proyecto</h2><p>'+esc(p.description||'Añade aquí la información del proyecto desde el Modo Desarrollador.')+'</p></section><section class="nmc-section"><h2 class="nmc-section-title">Desarrollo</h2><p>Esta página utiliza la plantilla de proyectos de NegativeStudios y puede personalizarse completamente desde el editor visual.</p></section></article><aside class="project-sidebar"><dl><dt>Sección</dt><dd>Proyectos</dd><dt>Página</dt><dd>'+esc(p.title)+'</dd><dt>Estructura</dt><dd>Plantilla de proyecto</dd></dl></aside></div></section>';const legacyFooter=document.querySelector('footer:not(.ns-site-footer)');if(legacyFooter)legacyFooter.outerHTML=footer();else if(!document.querySelector('.ns-site-footer'))document.body.insertAdjacentHTML('beforeend',footer());}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();