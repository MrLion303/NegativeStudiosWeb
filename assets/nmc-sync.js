(function(){
  const root=window.NS_SITE_ROOT||'../../';
  const key=window.NMC_PAGE||'main';
  const href=path=>root+path;
  const socials=[['YouTube','https://www.youtube.com/@NegativeStudios','youtube'],['X','https://x.com/StudiosNegative','x'],['Patreon','https://www.patreon.com/NegativeStudios','patreon'],['Discord','https://discord.gg/nKxBA7qzAU','discord'],['Instagram','https://www.instagram.com/negativestudios/','instagram'],['Spotify','https://open.spotify.com/search/NegativeStudios','spotify'],['Facebook','https://www.facebook.com/NegativeStudios','facebook'],['Roblox','https://www.roblox.com/search/groups?keyword=NegativeStudios','roblox']];
  const downloadNav=`<a class="client-download" href="${href('descargar.html')}"><span class="client-download-label">Descargar Negative Client</span><svg class="client-download-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 3v11"></path><path d="m7 10 5 5 5-5"></path><path d="M5 20h14"></path></svg></a>`;
  const socialIcons=()=>`<div class="footer-social-icons">${socials.map(([name,url,slug])=>`<a href="${url}" target="_blank" rel="noreferrer" title="${name}" aria-label="${name}"><img src="https://cdn.simpleicons.org/${slug}/ffffff" alt="" loading="lazy"></a>`).join('')}</div>`;
  function footer(){return `<footer class="footer banned-footer"><div class="container banned-footer-inner"><div class="banned-footer-top"><a class="footer-wordmark" href="${href('index.html')}"><img src="${href('assets/media/brand-logo.webp')}" alt="NegativeStudios"><span><b>NEGATIVE</b><br>STUDIOS<sup>®</sup></span></a><div class="footer-column"><h4>NOSOTROS</h4><a href="${href('acerca.html')}">Sobre nosotros</a><a href="${href('colaboradores.html')}">Colaboradores</a><a href="${href('contacto.html')}">Contacto</a></div><div class="footer-column"><h4>LEGAL</h4><a href="${href('legal.html#terminos')}">Términos &amp;<br>Condiciones</a><a href="${href('legal.html#privacidad')}">Política de<br>Privacidad</a></div><div class="footer-column"><h4>COMMUNITY</h4><a href="https://discord.gg/nKxBA7qzAU" target="_blank" rel="noreferrer">Discord</a></div></div><div class="banned-footer-divider"></div><div class="banned-footer-bottom"><p>© Todos los derechos reservados. <a href="${href('index.html')}">NegativeStudios</a>. Vigente desde 2022.</p>${socialIcons()}</div></div></footer>`}
  function sync(){
    [['studio-wide.css','20261013c'],['action-layout.css','20261023b']].forEach(([name,version])=>{if(!document.querySelector('link[href*="'+name+'"]')){const l=document.createElement('link');l.rel='stylesheet';l.href=href('assets/'+name+'?v='+version);document.head.appendChild(l)}});
    if(!document.querySelector('link[href*="refresh.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href=href('assets/refresh.css?v=20260927f');document.head.appendChild(l)}
    const icon=document.querySelector('link[rel="icon"]');if(icon)icon.href=href('assets/media/brand-icon.webp');
    document.querySelectorAll('.brand img').forEach(img=>{img.src=href('assets/media/brand-logo.webp');img.alt='NegativeStudios'});
    const actions=document.querySelector('.nav-actions');if(actions)actions.innerHTML=downloadNav;
    const hero=document.querySelector('.nmc-hero');
    if(hero){hero.classList.add('project-shell-title');if(!document.querySelector('.project-media-band')){const title=document.querySelector('.nmc-title')?.textContent?.trim()||'NegativeMC Episodio 3';const media=document.createElement('section');media.className='project-media-band';media.innerHTML=`<div class="container"><div class="project-media-frame${key==='main'?'':' project-media-subpage'}"><img src="${href('assets/media/negativemc-ep3.webp')}" alt="NegativeMC Episodio 3"><div class="project-media-caption"><span class="pill">${key==='main'?'NegativeMC Episodio 3':title}</span></div></div></div>`;hero.insertAdjacentElement('afterend',media)}}
    document.querySelector('.nmc-content-wrap')?.classList.add('project-shell-content');
    const oldFooter=document.querySelector('.footer');if(oldFooter)oldFooter.outerHTML=footer();else document.body.insertAdjacentHTML('beforeend',footer());
  }
  function loadAccountUI(){
    if(document.querySelector('script[data-ns-account-script]'))return;
    const source=document.currentScript?.src;
    const ownScript=[...document.scripts].find(script=>script.src.includes('/assets/nmc-sync.js'));
    const scriptUrl=source||ownScript?.src;
    if(!scriptUrl)return;
    const accountScript=document.createElement('script');
    accountScript.src=new URL('accounts.js?v=20261030i',scriptUrl).href;
    accountScript.dataset.nsAccountScript='true';
    document.body.appendChild(accountScript);
  }
  const syncAndLoadAccounts=()=>{sync();loadAccountUI()};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(syncAndLoadAccounts));else requestAnimationFrame(syncAndLoadAccounts);
})();