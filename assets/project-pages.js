(function () {
  if (document.querySelector('script[data-ns-tab-resume]')) return;
  var source = document.currentScript;
  if (!source || !source.src) return;
  var script = document.createElement('script');
  script.src = new URL('tab-resume.js?v=20261020a', source.src).href;
  script.dataset.nsTabResume = 'true';
  document.head.appendChild(script);
})();
(function(){
const SCRIPT_URL=document.currentScript&&document.currentScript.src;
const PAGES={
  'personajes':{title:'Personajes',label:'Proyectos · Archivo',source:'https://sites.google.com/view/negativestudios/proyectos/personajes',sections:[]},
  'overland':{
    title:'OVERLAND',label:'Proyecto · Fase 2',source:'https://sites.google.com/view/negativestudios/proyectos/overland',
    gallery:[
      ['imagenes-proyectos/OVERLAND/banner_promocional.png','Banner promocional de OVERLAND'],
      ['imagenes-proyectos/OVERLAND/mapa_con_nombres_semana_1.png','Mapa con nombres · Semana 1'],
      ['imagenes-proyectos/OVERLAND/estudios_trabajando_en_el_proyecto.png','Producción y desarrollo'],
      ['imagenes-proyectos/OVERLAND/personaje_1_gregor_con_fondo.png','Gregor'],
      ['imagenes-proyectos/OVERLAND/personaje_2_eliana_con_fondo.png','Eliana'],
      ['imagenes-proyectos/OVERLAND/teaser2.png','Teaser visual 2'],
      ['imagenes-proyectos/OVERLAND/teaser3.png','Teaser visual 3']
    ],
    visualGroups:[
      {title:'IDENTIDAD Y ARTE OFICIAL',description:'La identidad visual que presenta el mundo de OVERLAND.',items:[
        ['imagenes-proyectos/OVERLAND/banner_promocional.png','Banner promocional'],
        ['imagenes-proyectos/OVERLAND/principal.png','Arte principal de OVERLAND']
      ]},
      {title:'MAPA CON NOMBRES · SEMANA 1',description:'El mapa de la primera semana, con las ubicaciones identificadas.',items:[
        ['imagenes-proyectos/OVERLAND/mapa_con_nombres_semana_1.png','Mapa con nombres de la primera semana']
      ]},
      {title:'PRODUCCIÓN DEL PROYECTO',description:'Parte del trabajo detrás de la preparación del servidor.',items:[
        ['imagenes-proyectos/OVERLAND/estudios_trabajando_en_el_proyecto.png','El equipo trabajando en OVERLAND']
      ]},
      {title:'PERSONAJES',description:'Personajes que forman parte del universo de OVERLAND.',items:[
        ['imagenes-proyectos/OVERLAND/personaje_1_gregor_con_fondo.png','Gregor'],
        ['imagenes-proyectos/OVERLAND/personaje_2_eliana_con_fondo.png','Eliana']
      ]},
      {title:'TEASERS VISUALES',description:'Imágenes publicadas para adelantar la llegada del proyecto.',carousel:true,items:[
        ['imagenes-proyectos/OVERLAND/teaser2.png','Teaser visual 2'],
        ['imagenes-proyectos/OVERLAND/teaser3.png','Teaser visual 3']
      ]}
    ],
    sections:[
      {title:'OVERLAND',p:['Es un SMP con cambios de dificultad, hecho para disfrutar la experiencia de Survival con Mods; contando con eventos semanales de Lore que expande el Universo Cinematográfico.','¿Estás listo para el DESAFÍO?']},
      {title:'DESARROLLO',p:['Este servidor da inicio a la Fase 2 del UCC (Universo Cinematográfico del Caos), el cual expande el Lore de los servidores de NegativeStudios y GG Studios.']}
    ],
    videos:[
      ['f4QOdfNcB0k','Tráiler cinematográfico'],
      ['JbNGIvFeDO4','Tráiler de gameplay'],
      ['LJgxOPFldMY','Teaser 1'],
      ['KkNRLeRSx4w','Teaser 2']
    ],
    videoGroups:[
      {title:'TRÁILERES OFICIALES',description:'La presentación cinematográfica y el vistazo al gameplay de OVERLAND.',items:[
        ['f4QOdfNcB0k','Tráiler cinematográfico'],
        ['JbNGIvFeDO4','Tráiler de gameplay']
      ]},
      {title:'TEASERS',description:'Adelantos publicados antes del estreno del proyecto.',items:[
        ['LJgxOPFldMY','Teaser 1'],
        ['KkNRLeRSx4w','Teaser 2']
      ]}
    ]
  },
  'proyecto-y':{title:'PROYECTO Y',label:'Proyecto · Fase 1',source:'https://sites.google.com/view/negativestudios/proyectos/proyecto-y',gallery:[['imagenes-proyectos/proyecto_y/fondo.png','Arte del mundo de Proyecto Y'],['imagenes-proyectos/proyecto_y/promocional_evento_final.png','Promoción del evento final'],['imagenes-proyectos/proyecto_y/logo_sin_fondo_de_evento_final_del_servidor.png','Identidad del evento final']],sections:[{title:'PROYECTO Y',p:['SMP secuela de Proyecto X, un servidor basado en la época medieval. Creado principalmente por el Bobiverso en colaboración con Negative.']},{title:'MAPA',p:['Proyecto Y cuenta con un mapa interactivo explorable, a demás de mundo abierto survival Vanilla.']},{title:'INVITADOS',p:['Estos son los jugadores invitados de Proyecto Y, siendo revelados en nuestras redes sociales!']},{title:'Evento Final',p:['Proyecto Y tuvo un evento final para terminar con su existencia. Un evento en vivo que solo pudo verse una vez en toda la historia!']}],videos:[['WGDLCsLLxkw','Evento final: Purga a la Realidad']]},
  'parasites':{title:'PARASITES',label:'Proyecto · Fase 2',source:'https://sites.google.com/view/negativestudios/proyectos/parasites',gallery:[['imagenes-proyectos/PARASITES/fondo.png','Arte del mundo infectado'],['imagenes-proyectos/PARASITES/logo_con_fondo_promocional.png','Identidad promocional'],['imagenes-proyectos/PARASITES/logo_sin_fondo.png','Logotipo de PARASITES']],sections:[{title:'PARASITES',p:['El mundo que conocemos ha quedado infectado. Los supervivientes deberán encontrar la forma de poder devolver el mundo a la normalidad. Un evento de 6 días original en el que adaptarse es la escapatoria.']}]},
  'culling-games':{title:'CULLING GAMES',label:'Proyecto · No canon',source:'https://sites.google.com/view/negativestudios/proyectos/culling-games',sections:[{title:'Jujutsu Kaisen: Juego del Sacrificio',p:['Un evento basado en la Temporada 3 del anime de Jujutsu Kaisen. Un Battle Royale con técnicas ritual, donde el ganador será el último que quede en pie.','Estrenado en enero del 2026.']}]},
  'pdc-rebirth':{title:'PDC: REBIRTH',label:'Proyecto · Fase 1',source:'https://sites.google.com/view/negativestudios/proyectos/pdc-rebirth',sections:[{title:'Permadeath Casual: REBIRTH',p:['Servidor basado de Permadeath de ElRichMC, innovando con cambios de dificultad cada 5 días, últimas versiones del juego, eventos masivos, misiones, items nuevos en el juego, entre mucho más. Salió en 24 Julio y concluyó el 21 de Septiembre de 2025.']}],gallery:[['imagenes-proyectos/Permadeath_rebirth/promocional_1.png','Promoción de REBIRTH'],['imagenes-proyectos/Permadeath_rebirth/promocional_3.png','Arte promocional de REBIRTH'],['imagenes-proyectos/Permadeath_rebirth/teasers/1.png','Teaser de REBIRTH'],['imagenes-proyectos/Permadeath_rebirth/muertes/AlexNmx.png','Registro de una eliminación']],videos:[['dPgzcDsNdww','Tráiler cinematográfico y gameplay'],['Ro0iOKxDU8g','Evento 1'],['Nr1ZQLQLMVM','Evento 2'],['p6ebHPbI6u8','Evento 3'],['MkAIrvdZV4A','Compilación de audios de historia']]},
  'negative-awards':{title:'NEGATIVE AWARDS',label:'Proyecto · No canon',source:'https://sites.google.com/view/negativestudios/proyectos/negative-awards',gallery:[['imagenes-proyectos/NegativeAwards/CATEGORIAS.png','Categorías de los Negative Awards'],['imagenes-proyectos/NegativeAwards/fondo.png','Arte de la gala'],['imagenes-proyectos/NegativeAwards/logo_sin_fondo.png','Logotipo de Negative Awards']],sections:[{title:'CATEGORÍAS NOMINADAS EN LOS NEGATIVE AWARDS',p:['Negative Awards es un evento en el que se premia a jugadores y proyectos del estudio en diferentes categorías. Todo esto con la finalidad de agradecer públicamente a todos por su apoyo.','Las categorías mostradas en la imagen son las de esta fase. Se planea hacer premiaciones cada cambio de fase del estudio.']},{title:'VOTA POR TUS FAVORITOS EN LAS CATEGORÍAS DE LOS NEGATIVE AWARDS AQUÍ',p:['Tu voto será anónimo. Si apareces en las categorías, puedes votar por ti, siempre y cuando lo creas merecedor. Se premiará a la persona que protagonice algún clip o circunstancia donde no se especifique un jugador.']}],videos:[['-knMbt_weY4','Tráiler oficial de Negative Awards'],['tCvdg--FYpM','Gala completa de Negative Awards']],links:[['Formulario de votación original','https://docs.google.com/forms/d/e/1FAIpQLSedflLA6CVqzRPeQzUqE2tiJjJT9QKlD6YR30UjJw_BGVvscQ/viewform']]},
  'proyecto-x':{title:'Proyecto X',label:'Proyecto · Fase 1',source:'https://sites.google.com/view/negativestudios/proyectos/proyecto-x',gallery:[['imagenes-proyectos/proyecto_x/fondo.png','Arte del mundo de Proyecto X'],['imagenes-proyectos/proyecto_x/logo.png','Logotipo de Proyecto X']],sections:[{title:'Proyecto X',p:['Proyecto X fue un SMP en colaboración con la comunidad del YouTuber Bobicraft, "Bobiverso", creadores de Comandiulandia.','Este servidor comenzó como una idea de un SMP cooperativo casual, donde los jugadores tenían la regla universal de construir mega bases. Uniendo a la comunidad de NegativeStudios y Bobiverso.']},{title:'NegativeStudios x Bobiverso',p:['Después del éxito que fue "Permadeath Casual: Final Chapter", se reveló al público la colaboración que traería meses de diversión a la comunidad. BobiExplica, también conocido como NickSz0 y fundador de Bobiverso, se volvió la mano derecha del fundador de NegativeStudios, y financió y dirigió mayor parte del servidor.','Recuerdos de Proyecto X, fotografías tomadas por todos los miembros!']}],videos:[['eIYpBYJy4b4','Teaser trailer de Proyecto X']],links:[['Clip de Proyecto X en Medal','https://medal.tv/games/minecraft/clips/imt9nwqt5JFReF9Xb/d133784dJgES?invite=cr-MSw4M00sMjQzNTQwMjk4LA']]},
    'permamuerte':{title:'Permadeath Casual I, II y III',label:'Proyecto · No canon',source:'https://sites.google.com/view/negativestudios/proyectos/proyectos',gallery:[['imagenes-proyectos/Permadeath_casual_final_chapter/principal.png','Arte principal de Final Chapter'],['imagenes-proyectos/Permadeath_casual_final_chapter/logo.png','Logotipo de Final Chapter'],['imagenes-proyectos/Permadeath_casual_final_chapter/logo_version_cuadrada.png','Identidad cuadrada']],sections:[{title:'Permadeath Casual I, II y III',p:['Tres ediciones de supervivencia hardcore inspiradas en Permadeath, con cambios de dificultad originales y una experiencia progresivamente más ambiciosa.']},{title:'Final Chapter',p:['La tercera edición introdujo cambios de dificultad únicos cada 5 días y cerró el arco principal de Permadeath Casual.']} ]},
'pdc-final-chapter':{title:'Permadeath Casual: Final Chapter',label:'Proyecto · No canon',source:'https://sites.google.com/view/negativestudios/proyectos/pdc-final-chapter',sections:[{title:'Información',p:['"Permadeath Casual: Final Chapter" fue la tercera edición de una serie de servidores del mismo nombre. Inicio el 24 de marzo de 2024 para terminar el 21 de mayo del mismo año.','No era un Permadeath común y corriente, ya que implementaba cambios de dificultad únicos y completamente originales cada 5 días.']},{title:'Cambios de dificultad',p:['A continuación se adjuntan los Cambios de Dificultad Originales que se pudieron ver a lo largo de la serie.']}],gallery:[['imagenes-proyectos/Permadeath_casual_final_chapter/principal.png','Arte principal de Final Chapter'],['imagenes-proyectos/Permadeath_casual_final_chapter/logo.png','Logotipo de Final Chapter'],['imagenes-proyectos/Permadeath_casual_final_chapter/logo_version_cuadrada.png','Identidad cuadrada']]}
};
const key=window.NS_PROJECT_PAGE;const p=PAGES[key];const root=window.NS_SITE_ROOT||'../../';const navHref=x=>root+x;const asset=x=>root+x.replace(/^\.\.\//,'');
const esc=s=>String(s??'').replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));
const href=x=>String(x||'').indexOf('http://')===0||String(x||'').indexOf('https://')===0?String(x):asset(x);
const socials=[['YouTube','https://www.youtube.com/@NegativeStudios_','youtube'],['X','https://x.com/StudiosNegative','x'],['Patreon','https://www.patreon.com/NegativeStudios','patreon'],['Discord','https://discord.gg/nKxBA7qzAU','discord'],['Instagram','https://www.instagram.com/negativestudios_/?hl=es','instagram'],['Spotify','https://open.spotify.com/intl-es/artist/6oYt0nvLVZoTrGCe9XXbcO?si=XOCONaPLQNiIi954FPzqrA','spotify'],['Facebook','https://www.facebook.com/NegativeStudios','facebook'],['Roblox','https://www.roblox.com/search/groups?keyword=NegativeStudios','roblox']];
const socialNav=()=>`<div class="nav-actions"><a class="client-download" href="${navHref('descargar.html')}"><span class="client-download-label">Descargar Negative Client</span><svg class="client-download-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 3v11"></path><path d="m7 10 5 5 5-5"></path><path d="M5 20h14"></path></svg></a></div>`
function nav(){return `<header class="nav"><div class="container nav-inner"><a class="brand" href="${navHref('index.html')}"><img src="${href('assets/media/brand-logo.webp')}" alt="NegativeStudios" width="40" height="40"><span>NegativeStudios</span></a><nav class="nav-links" id="navLinks"><a href="${navHref('index.html')}">Inicio</a><a class="active" href="${navHref('proyectos.html')}">Proyectos</a><a href="${navHref('anuncios.html')}">Anuncios</a><a href="${navHref('equipo.html')}">Equipo</a><a href="${navHref('acerca.html')}">Nosotros</a></nav>${socialNav()}<button class="menu-btn" aria-label="Abrir navegación" aria-controls="navLinks" aria-expanded="false">☰</button></div></header>`}
function socialIcons(){return `<div class="footer-social-icons">${socials.map(([name,url,slug])=>`<a href="${url}" target="_blank" rel="noreferrer" title="${name}" aria-label="${name}"><img src="https://cdn.simpleicons.org/${slug}/ffffff" alt="" loading="lazy"></a>`).join('')}</div>`}
function footer(){return `<footer class="ns-site-footer">
  <div class="ns-footer-shell"><div class="ns-footer-main">
    <a class="ns-footer-brand" href="/index.html" aria-label="NegativeStudios, inicio"><img src="/assets/media/brand-logo.webp" alt=""><span><b>NEGATIVE</b><br>STUDIOS<sup>®</sup></span></a>
    <div class="ns-footer-column"><h4>NOSOTROS</h4><a href="/acerca.html">Sobre nosotros</a><a href="/colaboradores.html">Colaboradores</a><a href="/contacto.html">Contacto</a></div>
    <div class="ns-footer-column"><h4>LEGAL</h4><a href="/legal.html#terminos">Términos &amp;<br>Condiciones</a><a href="/legal.html#privacidad">Política de<br>Privacidad</a></div>
    <div class="ns-footer-column"><h4>COMMUNITY</h4><a href="https://discord.gg/nKxBA7qzAU" target="_blank" rel="noreferrer">Discord</a></div>
  </div><div class="ns-footer-divider"></div><div class="ns-footer-bottom">
    <p>© Todos los derechos reservados. <a href="/index.html">NegativeStudios</a>. Vigente desde 2022.</p>
    <nav class="ns-footer-socials" aria-label="Redes sociales">
      <a href="https://www.youtube.com/@NegativeStudios" target="_blank" rel="noreferrer" title="YouTube" aria-label="YouTube"><img src="https://cdn.simpleicons.org/youtube/ffffff" alt="" loading="lazy"></a>
      <a href="https://x.com/StudiosNegative" target="_blank" rel="noreferrer" title="X" aria-label="X"><img src="https://cdn.simpleicons.org/x/ffffff" alt="" loading="lazy"></a>
      <a href="https://www.patreon.com/NegativeStudios" target="_blank" rel="noreferrer" title="Patreon" aria-label="Patreon"><img src="https://cdn.simpleicons.org/patreon/ffffff" alt="" loading="lazy"></a>
      <a href="https://discord.gg/nKxBA7qzAU" target="_blank" rel="noreferrer" title="Discord" aria-label="Discord"><img src="https://cdn.simpleicons.org/discord/ffffff" alt="" loading="lazy"></a>
      <a href="https://www.instagram.com/negativestudios/" target="_blank" rel="noreferrer" title="Instagram" aria-label="Instagram"><img src="https://cdn.simpleicons.org/instagram/ffffff" alt="" loading="lazy"></a>
      <a href="https://open.spotify.com/search/NegativeStudios" target="_blank" rel="noreferrer" title="Spotify" aria-label="Spotify"><img src="https://cdn.simpleicons.org/spotify/ffffff" alt="" loading="lazy"></a>
      <a href="https://www.facebook.com/NegativeStudios" target="_blank" rel="noreferrer" title="Facebook" aria-label="Facebook"><img src="https://cdn.simpleicons.org/facebook/ffffff" alt="" loading="lazy"></a>
      <a href="https://www.roblox.com/search/groups?keyword=NegativeStudios" target="_blank" rel="noreferrer" title="Roblox" aria-label="Roblox"><img src="https://cdn.simpleicons.org/roblox/ffffff" alt="" loading="lazy"></a>
    </nav></div></div>
</footer>`}
function media(){const image=window.NS_PROJECT_ARTWORK?.[key]||'';const cls=image?'project-media-frame':'project-media-frame project-media-fallback';return `<div class="project-media-frame project-detail-art ${image?'':'project-media-fallback'}">${image?`<img data-ns-project-image="${key}" src="${href(image)}" alt="Portada de ${esc(p.title)}" fetchpriority="high">`:''}<div class="project-media-caption"><span class="pill">${esc(p.label)}</span></div><span class="project-art-index">NEGATIVE / ${esc(key.toUpperCase())}</span></div>`}
function sortVisualGroups(groups){
  const priority=group=>{
    const title=String(group.title||'').toLowerCase();
    if(/mapa|maps?/.test(title))return 0;
    if(/producci|gameplay|jugabilidad|mec[aá]nica|sistema|inventario|captura|registro|pase de batalla/.test(title))return 1;
    if(/personaje|colaboraci|reparto/.test(title))return 2;
    if(/promoci|evento|categor|identidad|arte oficial|logo/.test(title))return 3;
    if(/teaser|adelanto/.test(title))return 5;
    return 4;
  };
  return groups.map((group,index)=>({group,index})).sort((a,b)=>priority(a.group)-priority(b.group)||a.index-b.index).map(item=>item.group);
}
function getVisualGroups(){
  if(Array.isArray(p.visualGroups)&&p.visualGroups.length)return sortVisualGroups(p.visualGroups);
  const groups=new Map();
  (p.gallery||[]).forEach(item=>{
    const src=item[0]||'',caption=item[1]||'';
    const keyText=(src+' '+caption).toLowerCase();
    let key='art',title='ARTE E IDENTIDAD',description='Imágenes oficiales y recursos visuales del proyecto.';
    if(/mapa|map_/.test(keyText)){key='maps';title='MAPAS Y TERRITORIOS';description='Mapas y referencias visuales del mundo.'}
    else if(/teaser/.test(keyText)){key='teasers';title='TEASERS';description='Adelantos visuales publicados para el proyecto.'}
    else if(/captura|inventario|jugabilidad|gameplay|objetos?|escena|construcci[oó]n|mec[aá]nica|sistema/.test(keyText)){key='gameplay';title='CONTENIDO DEL JUEGO';description='Capturas, recursos y elementos que muestran la experiencia dentro del juego.'}
    else if(/gregor|eliana|personaje|personajes/.test(keyText)){key='characters';title='PERSONAJES';description='Personajes que forman parte de esta experiencia.'}
    else if(/muerte|eliminaci|registro/.test(keyText)){key='records';title='REGISTROS DE PARTIDA';description='Registros y momentos documentados durante el proyecto.'}
    else if(/promoc|categor|evento|gala/.test(keyText)){key='promotion';title='PROMOCIÓN Y EVENTOS';description='Material relacionado con la difusión y los eventos.'}
    if(!groups.has(key))groups.set(key,{title,description,items:[]});
    groups.get(key).items.push(item);
  });
  return sortVisualGroups(Array.from(groups.values()));
}
function visualSections(){
  const groups=getVisualGroups();
  if(!groups.length)return '';
  const visualCard=(item,index,group)=>{
    const source=href(item[0]);
    const label=esc(item[1]||'Recurso visual');
    const fit='contain';
    const backdrop=source.replace(/'/g,'%27').replace(/\\/g,'%5C');
    return `<figure class="project-visual-card"><button class="project-gallery-zoom" type="button" style="--gallery-backdrop:url('${backdrop}');--gallery-fit:${fit}" data-gallery-open data-gallery-src="${source}" data-gallery-caption="${label}" aria-label="Ampliar: ${label}"><img src="${source}" alt="${label}" loading="lazy" decoding="async"><span class="project-gallery-zoom-indicator" aria-hidden="true">↗</span></button><figcaption><span class="project-visual-index">${String(index+1).padStart(2,'0')}</span><span class="project-visual-caption">${label}</span></figcaption></figure>`;
  };
  return '<section class="project-visual-collection" id="projectVisuals" aria-label="Imágenes, mapas y material visual">'+groups.map((group,groupIndex)=>{
    const items=group.items||[];
    if(!items.length)return '';
    return '<section class="project-visual-group" id="project-visual-'+(groupIndex+1)+'"><header class="project-visual-heading"><span class="eyebrow">ARCHIVO VISUAL / '+String(groupIndex+1).padStart(2,'0')+'</span><h2>'+esc(group.title||'Material visual')+'</h2>'+(group.description?'<p>'+esc(group.description)+'</p>':'')+'</header><div class="project-visual-grid project-masonry-gallery">'+items.map((item,index)=>visualCard(item,index,group)).join('')+'</div></section>';
  }).join('')+'</section>';
}
function sortVideoGroups(groups){
  const rank=group=>{const title=String(group.title||'').toLowerCase();if(/tr[aá]iler|trailer|gameplay/.test(title))return 0;if(/evento|transmisi|gala/.test(title))return 1;if(/historia|lore|audio/.test(title))return 2;if(/teaser|adelanto/.test(title))return 4;return 3;};
  return groups.slice().sort((a,b)=>rank(a)-rank(b));
}
function getVideoGroups(){
  if(Array.isArray(p.videoGroups)&&p.videoGroups.length)return sortVideoGroups(p.videoGroups);
  const groups=new Map();
  (p.videos||[]).forEach(item=>{
    const title=item[1]||'',lower=title.toLowerCase();
    let key='special',name='CONTENIDO AUDIOVISUAL',description='Piezas publicadas en los canales oficiales del proyecto.';
    if(/teaser|adelanto/.test(lower)){key='teasers';name='TEASERS';description='Adelantos publicados antes del lanzamiento.'}
    else if(/tráiler|trailer|gameplay/.test(lower)){key='trailers';name='TRÁILERES';description='Presentaciones y avances oficiales.'}
    else if(/evento|gala|purga|final/.test(lower)){key='events';name='EVENTOS Y TRANSMISIONES';description='Registros de eventos y momentos en vivo.'}
    else if(/audio|historia|lore/.test(lower)){key='story';name='ARCHIVO DE HISTORIA';description='Material de audio y narrativa del proyecto.'}
    if(!groups.has(key))groups.set(key,{title:name,description,items:[]});
    groups.get(key).items.push(item);
  });
  return sortVideoGroups(Array.from(groups.values()));
}
function renderVideoCollection(groups,id,title,description){
  if(!groups.length)return '';
  let index=0;
  return '<section class="project-video-collection" id="'+id+'"><header class="project-video-main-heading"><span class="eyebrow">ARCHIVO AUDIOVISUAL</span><h2>'+title+'</h2><p>'+description+'</p></header>'+groups.map((group,groupIndex)=>'<section class="project-video-group"><header class="project-video-heading"><span>'+String(groupIndex+1).padStart(2,'0')+' / NEGATIVE STUDIOS</span><h3>'+esc(group.title||'CONTENIDO AUDIOVISUAL')+'</h3>'+(group.description?'<p>'+esc(group.description)+'</p>':'')+'</header><div class="project-video-grid">'+(group.items||[]).map(([id,title])=>{index++;return '<article class="project-video-card"><div class="project-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'" title="'+esc(title)+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><div class="project-video-label"><span>'+String(index).padStart(2,'0')+'</span><strong>'+esc(title)+'</strong></div></article>'}).join('')+'</div></section>').join('')+'</section>';
}
function videos(){
  const groups=getVideoGroups().filter(group=>!/teaser|adelanto/i.test(group.title||''));
  return renderVideoCollection(groups,'projectVideos','Tráilers y contenido audiovisual','Tráilers oficiales, gameplay, eventos y piezas que muestran la experiencia principal.');
}
function teaserVideos(){
  const groups=getVideoGroups().filter(group=>/teaser|adelanto/i.test(group.title||''));
  return renderVideoCollection(groups,'projectTeasers','Teasers y adelantos','Avances promocionales organizados al final del contenido principal.');
}
function links(){if(!p.links?.length)return '';return `<section class="nmc-section project-links-section" id="projectLinks"><div class="project-block-heading"><span class="eyebrow">Continuar explorando</span><h2 class="nmc-section-title">Enlaces relacionados.</h2></div><div class="nmc-child-grid">${p.links.map(([t,u])=>`<a class="nmc-child" href="${u}" target="_blank" rel="noreferrer"><h3>${esc(t)}</h3><span class="nmc-arrow">Abrir enlace ↗</span></a>`).join('')}</div></section>`}
function comments(){return `<section id="projectComments" class="project-comments nmc-section" data-project-comments data-project-slug="${key}"><div class="project-comments-heading"><div><span class="eyebrow">Comunidad</span><h2>Comentarios del proyecto</h2></div><span class="project-comments-count" data-project-comments-count>0 comentarios</span></div><div class="project-comments-compose" data-project-comments-compose></div><div class="account-message" id="projectCommentsMessage" hidden role="status" aria-live="polite"></div><div class="project-comments-feed" data-project-comments-feed><p class="project-comment-empty">Los comentarios aparecerán aquí.</p></div></section>`}

function overlandMarkup(){
  if(key!=='overland')return '';
  return '<section class="overland-progress-section" aria-labelledby="overlandProgressTitle"><div class="overland-progress-inner"><h2 class="overland-progress-title" id="overlandProgressTitle">Progreso de OVERLAND</h2><div id="overlandProgressContainer" aria-live="polite">Cargando progreso...</div></div></section>'+
  '<section class="overland-coming-soon" aria-label="Cuenta regresiva de OVERLAND">'+
    '<div class="overland-coming-soon-inner">'+
      '<img class="overland-coming-soon-image" src="https://imgur.com/DVtvH2Z.png" alt="DESENLACE" loading="lazy">'+
      '<div class="overland-coming-soon-text" id="overlandCountdownTitle">TRAILER GAMEPLAY</div>'+
      '<div class="overland-countdown" id="overlandCountdown" aria-label="Tiempo restante para el inicio de OVERLAND">'+
        '<div class="overland-countdown-unit"><span id="overlandDays">00</span><small>D</small></div>'+
        '<span class="overland-countdown-separator" aria-hidden="true">:</span>'+
        '<div class="overland-countdown-unit"><span id="overlandHours">00</span><small>H</small></div>'+
        '<span class="overland-countdown-separator" aria-hidden="true">:</span>'+
        '<div class="overland-countdown-unit"><span id="overlandMinutes">00</span><small>M</small></div>'+
        '<span class="overland-countdown-separator" aria-hidden="true">:</span>'+
        '<div class="overland-countdown-unit"><span id="overlandSeconds">00</span><small>S</small></div>'+
      '</div>'+
    '</div>'+
  '</section>';
}
function installOverlandStyles(){
  if(key!=='overland'||document.getElementById('overland-page-styles'))return;
  if(!document.querySelector('link[data-overland-font]')){
    const font=document.createElement('link');
    font.rel='stylesheet';
    font.href='https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap';
    font.dataset.overlandFont='true';
    document.head.appendChild(font);
  }
  const style=document.createElement('style');
  style.id='overland-page-styles';
  style.textContent=[
    '.overland-progress-section{width:100%;padding:54px 20px 28px;background:transparent}',
    '.overland-progress-inner{width:min(900px,100%);margin:0 auto}',
    '.overland-progress-title{text-align:center;font-size:clamp(2.6rem,7vw,4rem);line-height:1.08;margin:0 0 30px;background:linear-gradient(90deg,#773407,#f5f17d,#773407);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:overlandGoldShift 4s ease-in-out infinite}',
    '@keyframes overlandGoldShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}',
    '.overland-progress-box{margin:0 0 18px}',
    '.overland-progress-info{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin-bottom:6px;font-size:14px;color:#fff}',
    '.overland-progress-info span:first-child{min-width:0;overflow-wrap:anywhere}',
    '.overland-progress-info span:last-child,.overland-progress-info strong:last-child{white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.overland-progress-track{width:100%;height:26px;position:relative;overflow:hidden;border-radius:999px!important;background:rgba(255,255,255,.05);backdrop-filter:blur(10px);box-shadow:inset 0 0 10px rgba(255,255,255,.05)}',
    '.overland-progress-fill{height:100%;width:0%;position:relative;overflow:hidden;border-radius:999px!important;transition:width 1s cubic-bezier(.25,.8,.25,1);background:linear-gradient(270deg,#00ff88,#00ccff,#7a5cff,#00ff88);background-size:400% 400%;animation:overlandGradientMove 4s ease infinite;box-shadow:0 0 10px rgba(0,255,200,.35),0 0 25px rgba(0,180,255,.25)}',
    '.overland-progress-fill:after{content:"";position:absolute;top:0;left:-60%;width:60%;height:100%;background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent);animation:overlandShine 2.5s infinite}',
    '@keyframes overlandGradientMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}',
    '@keyframes overlandShine{0%{left:-60%}100%{left:120%}}',
    '.overland-progress-box.general .overland-progress-fill{background:linear-gradient(270deg,#ffb300,#ffd700,#fff2a8,#ffb300);background-size:400% 400%;animation:overlandGradientMove 3.5s ease infinite;box-shadow:0 0 12px rgba(255,215,0,.45),0 0 30px rgba(255,180,0,.25)}',
    '.overland-progress-box.general .overland-progress-info strong{font-size:16px}',
    '.overland-trailer-grid{grid-template-columns:minmax(0,1fr);margin-top:0}',
    '.overland-trailer-grid .video-card{width:100%}',
    '.overland-info-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;align-items:start}',
    '.overland-info-grid .nmc-section{min-width:0;margin:0 0 34px;padding:0 0 30px}',
    '.overland-info-grid .nmc-section-title{margin-bottom:16px}',
    '@media(max-width:700px){.overland-info-grid{grid-template-columns:minmax(0,1fr);gap:0}.overland-info-grid .nmc-section{margin-bottom:28px}}',
    '.overland-teasers-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;align-items:start}',
    '.overland-teasers-layout>.nmc-section{min-width:0;margin:0 0 34px}',
    '.overland-carousel-panel{min-width:0;margin:0 0 34px}',
    '.overland-carousel{width:100%}',
    '.overland-carousel-frame{width:100%;aspect-ratio:4/3;position:relative;overflow:hidden;background:rgba(255,255,255,.04);border:1px solid var(--line)}',
    '.overland-carousel-track{display:flex;width:100%;height:100%;transition:transform .55s cubic-bezier(.22,.61,.36,1);will-change:transform}',
    '.overland-carousel-track>img{display:block;flex:0 0 100%;width:100%;min-width:100%;height:100%;object-fit:cover;user-select:none}',
    '.overland-carousel-controls{display:flex;align-items:center;justify-content:center;gap:18px;margin-top:14px}',
    '.overland-carousel-controls>button{display:grid;place-items:center;width:36px;height:36px;border:1px solid var(--line);background:rgba(255,255,255,.035);color:#fff;font-size:24px;line-height:1;cursor:pointer;transition:background .2s ease,border-color .2s ease}',
    '.overland-carousel-controls>button:hover{background:rgba(102,194,255,.12);border-color:var(--line-strong)}',
    '.overland-carousel-dots{display:flex;align-items:center;justify-content:center;gap:9px}',
    '.overland-carousel-dots>button{width:7px;height:7px;padding:0;border:0;background:rgba(255,255,255,.35);cursor:pointer;transition:transform .2s ease,background .2s ease}',
    '.overland-carousel-dots>button.is-active{background:var(--accent);transform:scale(1.3)}',
    '.ns-editor-carousel-preview .overland-carousel-frame{aspect-ratio:auto;overflow:visible}',
    '.ns-editor-carousel-preview .overland-carousel-track{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;height:auto;transform:none!important;transition:none}',
    '.ns-editor-carousel-preview .overland-carousel-track>img{width:100%;min-width:0;height:auto;aspect-ratio:4/3;object-fit:cover;cursor:pointer}',
    '.ns-editor-carousel-preview .overland-carousel-controls{display:none}',
    '@media(max-width:700px){.overland-teasers-layout{grid-template-columns:minmax(0,1fr);gap:6px}.overland-teasers-layout>.nmc-section{margin-bottom:24px}.overland-carousel-panel{margin-bottom:30px}.overland-carousel-frame{aspect-ratio:16/10}}',
    '.overland-progress-error{color:#ffb8b8;text-align:center;padding:12px 0}',
    '.overland-coming-soon{display:flex;justify-content:center;align-items:center;width:100%;padding:12px 20px 76px;background:transparent;text-align:center}',
    '.overland-coming-soon-inner{width:min(666px,100%);margin:0 auto}',
    '.overland-coming-soon-image{display:block;width:100%;max-width:666px;height:auto;margin:0 auto 10px}',
    '.overland-coming-soon-text{position:relative;top:-10px;font-family:"Bebas Neue",sans-serif!important;font-size:clamp(1.65rem,4.5vw,2.65rem);line-height:1;letter-spacing:3px;color:#f5f17d;animation:overlandBlinkText 1s infinite alternate}',
    '.overland-countdown{display:flex;justify-content:center;align-items:flex-start;gap:clamp(5px,2vw,18px);margin:-2px auto 0;padding:0 8px;color:#f5f17d;font-family:"Bebas Neue",sans-serif;font-variant-numeric:tabular-nums}',
    '.overland-countdown-unit{display:flex;flex-direction:column;align-items:center;min-width:clamp(42px,9vw,75px);animation:overlandBlinkText 1s infinite alternate}',
    '.overland-countdown-unit span{font-size:clamp(2.8rem,8vw,5rem);line-height:.95}',
    '.overland-countdown-unit small{margin-top:9px;font-size:clamp(1rem,2vw,1.3rem);letter-spacing:2px;color:#f5f17d}',
    '.overland-countdown-separator{font-size:clamp(2.8rem,7vw,4.5rem);line-height:.9;animation:overlandBlinkText 1s infinite alternate}',
    '@keyframes overlandBlinkText{0%{color:#f5f17d}100%{color:#773407}}',
    '@media(max-width:600px){.overland-progress-section{padding:42px 16px 22px}.overland-progress-title{margin-bottom:25px}.overland-progress-info{font-size:13px;gap:10px}.overland-progress-track{height:22px}.overland-coming-soon{padding:8px 16px 56px}.overland-coming-soon-text{letter-spacing:2px}.overland-countdown{gap:3px}.overland-countdown-unit{min-width:38px}}',
    '@media(prefers-reduced-motion:reduce){.overland-progress-title,.overland-progress-fill,.overland-progress-fill:after,.overland-coming-soon-text,.overland-countdown-unit,.overland-countdown-separator{animation:none!important;transition:none!important}}'
  ].join('\n');
  document.head.appendChild(style);
}
function parseOverlandCsv(text){
  const rows=[];
  let row=[],field='',quoted=false;
  const csv=String(text||'').replace(/^\uFEFF/,'');
  for(let i=0;i<csv.length;i++){
    const ch=csv[i];
    if(quoted){
      if(ch==='"'){
        if(csv[i+1]==='"'){field+='"';i++;}
        else quoted=false;
      }else field+=ch;
    }else if(ch==='"'&&field.length===0)quoted=true;
    else if(ch===','){row.push(field);field='';}
    else if(ch==='\n'){
      row.push(field);
      if(row.some(cell=>String(cell).trim()))rows.push(row);
      row=[];field='';
    }else if(ch!=='\r')field+=ch;
  }
  if(field.length||row.length){row.push(field);if(row.some(cell=>String(cell).trim()))rows.push(row);}
  return rows;
}
function escapeOverlandHtml(value){
  return String(value??'').replace(/[&<>"']/g,function(ch){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];
  });
}
function initOverlandProgress(){
  if(key!=='overland')return;
  const container=document.getElementById('overlandProgressContainer');
  if(!container)return;
  const csvUrl='https://docs.google.com/spreadsheets/d/e/2PACX-1vRW4W8W3eafn7UM8B5RlIToQpowNCopdnQtUEHayb4eEUNzYOEcK4AbV5F_2kSQav6ya1jNaXNmuVuk/pub?output=csv';
  const formatPercent=new Intl.NumberFormat('es-MX',{maximumFractionDigits:2});
  async function cargarDatos(){
    try{
      const response=await fetch(csvUrl+'&t='+Date.now(),{cache:'no-store'});
      if(!response.ok)throw new Error('No se pudo consultar la hoja de cálculo.');
      const csv=await response.text();
      const datos=parseOverlandCsv(csv).map(columns=>{
        const nombre=String(columns[0]||'').trim();
        const raw=String(columns[1]??'').trim().replace(/%/g,'').replace(',','.');
        const porcentaje=Number(raw);
        if(!nombre||!Number.isFinite(porcentaje))return null;
        return {nombre:nombre,porcentaje:Math.max(0,Math.min(100,porcentaje))};
      }).filter(Boolean);
      if(!datos.length){
        container.innerHTML='<p class="overland-progress-error">Todavía no hay datos de progreso disponibles.</p>';
        return;
      }
      const promedio=datos.reduce((total,item)=>total+item.porcentaje,0)/datos.length;
      let html='<div class="overland-progress-box general"><div class="overland-progress-info"><strong>Progreso General</strong><strong>'+formatPercent.format(promedio)+'%</strong></div><div class="overland-progress-track"><div class="overland-progress-fill" style="width:'+promedio+'%"></div></div></div>';
      datos.forEach(item=>{
        html+='<div class="overland-progress-box"><div class="overland-progress-info"><span>'+escapeOverlandHtml(item.nombre)+'</span><span>'+formatPercent.format(item.porcentaje)+'%</span></div><div class="overland-progress-track"><div class="overland-progress-fill" style="width:'+item.porcentaje+'%"></div></div></div>';
      });
      container.innerHTML=html;
    }catch(error){
      container.innerHTML='<p class="overland-progress-error">Error cargando datos de progreso.</p>';
      console.error('OVERLAND progress:',error);
    }
  }
  cargarDatos();
  window.setInterval(cargarDatos,60000);
}


function initOverlandCountdown(){
  if(key!=='overland')return;

  const title=document.getElementById('overlandCountdownTitle');
  const countdown=document.getElementById('overlandCountdown');
  if(!title||!countdown)return;

  // Primera etapa: estreno del tráiler de gameplay.
  const trailerEnd=Date.UTC(2026,11,20,21,0,0);
  // Segunda etapa: inicio del evento.
  const eventEnd=Date.UTC(2027,0,31,21,0,0);
  let intervalId=null;

  function renderRemaining(endDate){
    const totalSeconds=Math.max(0,Math.floor((endDate-Date.now())/1000));
    const days=Math.floor(totalSeconds/86400);
    const hours=Math.floor((totalSeconds%86400)/3600);
    const minutes=Math.floor((totalSeconds%3600)/60);
    const seconds=totalSeconds%60;
    const format=value=>String(value).padStart(2,'0');

    document.getElementById('overlandDays').textContent=format(days);
    document.getElementById('overlandHours').textContent=format(hours);
    document.getElementById('overlandMinutes').textContent=format(minutes);
    document.getElementById('overlandSeconds').textContent=format(seconds);
  }

  function updateCountdown(){
    const now=Date.now();

    if(now<trailerEnd){
      title.textContent='TRAILER GAMEPLAY';
      title.style.display='';
      countdown.style.display='flex';
      renderRemaining(trailerEnd);
      return;
    }

    if(now<eventEnd){
      // Al terminar el contador del tráiler, comienza la cuenta del evento.
      title.textContent='';
      title.style.display='none';
      countdown.style.display='flex';
      renderRemaining(eventEnd);
      return;
    }

    // El evento ya llegó a su fecha de inicio y finaliza la cuenta regresiva.
    title.textContent='EVENTO TERMINADO';
    title.style.display='';
    countdown.style.display='none';
    if(intervalId!==null){
      window.clearInterval(intervalId);
      intervalId=null;
    }
  }

  updateCountdown();
  if(Date.now()<eventEnd)intervalId=window.setInterval(updateCountdown,1000);
}


function overlandContentMarkup(){
  if(key!=='overland')return '';
  const findSection=title=>p.sections.find(section=>section.title===title);
  const overland=findSection('OVERLAND');
  const development=findSection('DESARROLLO');
  const renderTextSection=section=>{
    if(!section)return '';
    return '<section class="nmc-section"><h2 class="nmc-section-title">'+esc(section.title)+'</h2>'+
      section.p.map(paragraph=>'<p>'+esc(paragraph)+'</p>').join('')+'</section>';
  };
  return '<div class="overland-info-grid">'+renderTextSection(overland)+renderTextSection(development)+'</div>';
}


function initOverlandCarousel(){
  if(key!=='overland')return;
  const editorPreview=new URLSearchParams(window.location.search).has('editor');
  if(editorPreview)document.documentElement.classList.add('ns-editor-carousel-preview');
  document.querySelectorAll('[data-overland-carousel]').forEach(carousel=>{
    if(carousel.dataset.nsCarouselReady==='true')return;
    const track=carousel.querySelector('[data-overland-carousel-track]');
    const dots=carousel.querySelector('.overland-carousel-dots');
    const previous=carousel.querySelector('[data-overland-prev]');
    const next=carousel.querySelector('[data-overland-next]');
    if(!track||!dots)return;
    carousel.dataset.nsCarouselReady='true';
    let active=0;
    let slideCount=0;
    const slides=()=>Array.from(track.children).filter(node=>node.tagName==='IMG');
    const render=()=>{
      const items=slides();
      if(!items.length)return;
      if(active>=items.length)active=0;
      if(items.length!==slideCount){
        slideCount=items.length;
        dots.innerHTML=items.map((_,index)=>
          '<button type="button" data-overland-dot="'+index+'" aria-label="Ir a la imagen '+(index+1)+'"></button>'
        ).join('');
        dots.querySelectorAll('[data-overland-dot]').forEach(dot=>{
          dot.addEventListener('click',()=>{
            active=Number(dot.dataset.overlandDot)||0;
            render();
            restartAutoplay();
          });
        });
      }
      track.style.transform='translateX(-'+(active*100)+'%)';
      dots.querySelectorAll('[data-overland-dot]').forEach((dot,index)=>{
        dot.classList.toggle('is-active',index===active);
        dot.setAttribute('aria-current',index===active?'true':'false');
      });
      items.forEach((item,index)=>item.setAttribute('aria-hidden',index===active?'false':'true'));
    };
    const move=direction=>{
      const count=slides().length;
      if(count<2)return;
      active=(active+direction+count)%count;
      render();
      restartAutoplay();
    };
    let autoplay=null;
    const stopAutoplay=()=>{
      if(autoplay!==null){window.clearInterval(autoplay);autoplay=null;}
    };
    const restartAutoplay=()=>{
      stopAutoplay();
      if(!editorPreview&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&slides().length>1){
        autoplay=window.setInterval(()=>move(1),5000);
      }
    };
    previous?.addEventListener('click',()=>move(-1));
    next?.addEventListener('click',()=>move(1));
    carousel.addEventListener('mouseenter',stopAutoplay);
    carousel.addEventListener('mouseleave',restartAutoplay);
    render();
    restartAutoplay();
    const observer=new MutationObserver(()=>{
      const count=slides().length;
      if(count!==slideCount)render();
      restartAutoplay();
    });
    observer.observe(track,{childList:true});
  });
}


const PROJECT_DECKS={
  overland:'Supervivencia con mods, dificultad evolutiva y narrativa conectada al Universo Cinematográfico del Caos.',
  'proyecto-y':'Un SMP medieval de mundo abierto, con economía, mapa interactivo y una historia que expande el UCC.',
  parasites:'Un evento de supervivencia de seis días en un mundo afectado por una infección.',
  'culling-games':'Un Battle Royale inspirado en Jujutsu Kaisen, construido alrededor de técnicas rituales.',
  'pdc-rebirth':'Supervivencia hardcore con cambios de dificultad, misiones, objetos personalizados y eventos masivos.',
  'negative-awards':'Una premiación para reconocer a jugadores, proyectos y personas que han apoyado al estudio.',
  'proyecto-x':'Un SMP cooperativo creado junto a Bobiverso alrededor de la construcción de megabases.',
  permamuerte:'La colección de ediciones de Permadeath Casual y su evolución como experiencia hardcore.',
  'pdc-final-chapter':'La tercera edición de Permadeath Casual, con cambios de dificultad originales cada cinco días.'
};
function initProjectGalleryViewer(){
  if(window.NS_GALLERY_VIEWER_READY)return;
  window.NS_GALLERY_VIEWER_READY=true;
  const dialog=document.createElement('dialog');
  dialog.className='ns-gallery-viewer';
  dialog.setAttribute('aria-label','Vista ampliada de la imagen');
  dialog.innerHTML='<button class="ns-gallery-viewer-close" type="button" aria-label="Cerrar imagen" data-gallery-close>×</button><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(dialog);
  const image=dialog.querySelector('img');
  const caption=dialog.querySelector('figcaption');
  document.addEventListener('click',event=>{
    const trigger=event.target.closest('[data-gallery-open]');
    if(trigger){
      event.preventDefault();
      const source=trigger.getAttribute('data-gallery-src')||trigger.querySelector('img')?.src||'';
      const preview=trigger.querySelector('img');
      image.src=source;
      image.alt=preview?.alt||'Imagen del proyecto';
      caption.textContent=trigger.getAttribute('data-gallery-caption')||image.alt;
      if(typeof dialog.showModal==='function'){try{dialog.showModal()}catch{dialog.setAttribute('open','')}}
      else dialog.setAttribute('open','');
      return;
    }
    if(event.target===dialog&&dialog.open)dialog.close();
    if(event.target.closest('[data-gallery-close]'))dialog.close();
  });
  dialog.addEventListener('click',event=>{if(event.target===dialog&&dialog.open)dialog.close()});
}
function projectHero(){const deck=PROJECT_DECKS[key]||'Una experiencia creada dentro del archivo de proyectos de NegativeStudios.';const secondary=getVideoGroups().length?'#projectVideos':getVisualGroups().length?'#projectVisuals':'#projectOverview';const secondaryLabel=getVideoGroups().length?'Ver tráilers y eventos':'Explorar imágenes';return `<section class="project-detail-hero"><div class="container project-detail-hero-grid"><div class="project-detail-heading"><div class="nmc-breadcrumb"><a href="${navHref('proyectos.html')}">Proyectos</a><span>›</span><span>${esc(p.title)}</span></div><span class="eyebrow">${esc(p.label)}</span><h1 class="display nmc-title">${esc(p.title)}</h1><p class="project-detail-deck">${esc(deck)}</p><div class="project-detail-actions"><a class="btn primary" href="#projectOverview">Conocer el proyecto <span aria-hidden="true">↓</span></a><a class="btn ghost" href="${secondary}">${secondaryLabel} <span aria-hidden="true">↗</span></a></div></div><div class="project-detail-visual-wrap">${media()}</div></div><div class="container"><div class="project-detail-data"><span><small>CLASIFICACIÓN</small><b>${esc(p.label.replace('Proyecto · ','').replace(' · ',' / '))}</b></span><span><small>MATERIAL VISUAL</small><b>${getVisualGroups().reduce((count,group)=>count+(group.items?.length||0),0)} recursos</b></span><span><small>VIDEOS OFICIALES</small><b>${getVideoGroups().reduce((count,group)=>count+(group.items?.length||0),0)} piezas</b></span><span><small>NEGATIVE STUDIOS</small><b>Archivo de proyectos ↗</b></span></div></div></section>`}
function projectOutline(){const items=[['Resumen','#projectOverview']];if(key==='overland')items.push(['Progreso de desarrollo','#overlandProgressTitle'],['Cuenta regresiva','#overlandCountdownTitle']);if(getVideoGroups().some(group=>!/teaser|adelanto/i.test(group.title||'')))items.push(['Tráilers y eventos','#projectVideos']);if(getVisualGroups().length)items.push(['Imágenes y mapas','#projectVisuals']);if(getVideoGroups().some(group=>/teaser|adelanto/i.test(group.title||'')))items.push(['Teasers y adelantos','#projectTeasers']);if(p.links?.length)items.push(['Enlaces relacionados','#projectLinks']);items.push(['Comentarios','#projectComments']);return '<nav class="project-outline"><span class="eyebrow">EN ESTA PÁGINA</span><h3>Explora el contenido</h3>'+items.map(([label,target],i)=>'<a href="'+target+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+label+'</a>').join('')+'</nav>'}
function render(){
  if(!document.querySelector('link[data-ns-title-rail-fix]')){const style=document.createElement('link');style.rel='stylesheet';style.href='/assets/site-consistency.css?v=20261219-title-rail-fix';style.dataset.nsTitleRailFix='true';document.head.appendChild(style);}
  if(!document.querySelector('link[href*="footer.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='/assets/footer.css?v=20261219-interior-hierarchy';document.head.appendChild(l);}
  if(!p)return;
  document.title=`${p.title} — NegativeStudios`;
  if(!document.querySelector('link[href*="refresh.css"]')){
    const l=document.createElement('link');l.rel='stylesheet';l.href=asset('assets/refresh.css?v=20260930a');document.head.appendChild(l);
  }
  [['studio-wide.css','20261219-interior-hierarchy'],['action-layout.css','20261023b']].forEach(([name,version])=>{
    if(!document.querySelector('link[href*="'+name+'"]')){const l=document.createElement('link');l.rel='stylesheet';l.href=asset('assets/'+name+'?v='+version);document.head.appendChild(l);}
  });
  const icon=document.querySelector('link[rel="icon"]');if(icon)icon.href=href('assets/media/brand-icon.webp');
  document.body.insertAdjacentHTML('afterbegin',nav());
  const sections=key==='overland'?'':p.sections.map((s,index)=>`<section class="nmc-section project-story-section" id="project-section-${index+1}">${s.title?`<span class="project-section-number">${String(index+1).padStart(2,'0')}</span><h2 class="nmc-section-title">${esc(s.title)}</h2>`:''}${s.p.map(x=>`<p>${esc(x)}</p>`).join('')}</section>`).join('');
  const story=key==='overland'?overlandContentMarkup():sections;
  document.querySelector('#projectPage').innerHTML=projectHero()+overlandMarkup()+`<section class="section project-content-section" id="projectContent"><div class="container project-content-layout"><aside class="project-detail-rail">${projectOutline()}<div class="project-rail-note"><span>NEGATIVE / ARCHIVE</span><a href="${p.source}" target="_blank" rel="noreferrer">Consultar referencia original ↗</a></div></aside><article class="nmc-copy project-detail-content"><div class="project-overview-block" id="projectOverview">${story}</div>${videos()}${visualSections()}${teaserVideos()}${links()}${comments()}</article></div></section>`;
  initProjectGalleryViewer();if(key==='overland'){installOverlandStyles();initOverlandProgress();initOverlandCountdown();}
  document.body.insertAdjacentHTML('beforeend',footer());
  if(!document.querySelector('script[src*="dev-runtime.js"]')){const ds=document.createElement('script');ds.src=asset('assets/dev-runtime.js?v=10');document.body.appendChild(ds);}
  const menu=document.querySelector('.menu-btn'),n=document.querySelector('#navLinks');menu?.addEventListener('click',()=>{n?.classList.toggle('open');menu.setAttribute('aria-expanded',n?.classList.contains('open')?'true':'false');});
  if(!document.querySelector('script[data-ns-account-script]')){const accountScript=document.createElement('script');accountScript.src=new URL('accounts.js?v=20261219-interior-hierarchy',SCRIPT_URL).href;accountScript.dataset.nsAccountScript='true';document.body.appendChild(accountScript);}
}
function start(){const script=document.createElement('script');const artworkUrl=new URL('project-artwork.js',SCRIPT_URL);artworkUrl.searchParams.set('v','20261219-interior-hierarchy');script.src=artworkUrl.href;script.onload=function(){Promise.resolve(window.NS_PROJECT_ARTWORK_READY).then(render)};script.onerror=render;document.head.appendChild(script)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()
})();