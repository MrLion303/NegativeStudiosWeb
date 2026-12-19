(function(){
  var SCRIPT_URL=document.currentScript&&document.currentScript.src;
  var SITE_ROOT=SCRIPT_URL?new URL('../',SCRIPT_URL):new URL('./',location.href);
  var OFFICIAL_ARTWORK={
    overland:'imagenes-proyectos/OVERLAND/principal.png',
    'proyecto-y':'imagenes-proyectos/proyecto_y/principal.png',
    parasites:'imagenes-proyectos/PARASITES/principal.png',
    'pdc-rebirth':'imagenes-proyectos/Permadeath_rebirth/principal.png',
    'pc-rebirth':'imagenes-proyectos/Permadeath_rebirth/principal.png',
    'negative-awards':'imagenes-proyectos/NegativeAwards/principal.png',
    'negativemc-ep3':'imagenes-proyectos/NegativeMC_Episodio_3/principal.png',
    'negativemc-2':'imagenes-proyectos/NegativeMC_Episodio_3/principal.png',
    'proyecto-x':'imagenes-proyectos/proyecto_x/principal.png',
    permamuerte:'imagenes-proyectos/Permadeath_casual_final_chapter/principal.png',
    'pdc-final-chapter':'imagenes-proyectos/Permadeath_casual_final_chapter/principal.png',
    'game-or-trick':'imagenes-proyectos/game_or_trick/principal.png'
  };
  var ARTWORK={
    overland:'assets/media/overland.webp',
    'proyecto-y':'assets/media/proyecto-y.webp',
    parasites:'assets/media/parasites.webp',
    'pdc-rebirth':'assets/uploads/1790734033685-grande.png',
    'pc-rebirth':'assets/uploads/1790734033685-grande.png',
    'negative-awards':'assets/media/negative-awards.webp',
    'negativemc':'assets/media/negativemc.webp',
    'negativemc-ep3':'assets/media/negativemc-ep3.webp',
    'negativemc-2':'assets/media/negativemc-ep3.webp',
    'proyecto-x':'assets/media/proyecto-x.webp',
    permamuerte:'assets/media/pdc-final-chapter.webp',
    'pdc-final-chapter':'assets/media/pdc-final-chapter.webp'
  };
  Object.keys(OFFICIAL_ARTWORK).forEach(function(id){ARTWORK[id]=OFFICIAL_ARTWORK[id];});
  function applyProjectTheme(){
    var path=(location.pathname||'').toLowerCase();
    var theme='';
    if(path.indexOf('/overland/')!==-1)theme='overland';
    else if(path.indexOf('/parasites/')!==-1)theme='parasites';
    else if(path.indexOf('/pdc-rebirth/')!==-1)theme='pdc-rebirth';
    else if(path.indexOf('/pdc-final-chapter/')!==-1)theme='pdc-final-chapter';
    else if(path.indexOf('/permamuerte/')!==-1)theme='permamuerte';
    else if(path.indexOf('/negative-awards/')!==-1)theme='negative-awards';
    else if(path.indexOf('/negativemc-episodio-3/')!==-1)theme='negative-mc';
    else if(path.indexOf('/proyecto-x/')!==-1)theme='proyecto-x';
    else if(path.indexOf('/proyecto-y/')!==-1)theme='proyecto-y';
    else if(path.indexOf('/personajes/')!==-1)theme='negative-mc';
    if(theme)document.documentElement.setAttribute('data-ns-project-theme',theme);
    else document.documentElement.removeAttribute('data-ns-project-theme');
  }
  function imageUrl(path){path=String(path||'');return path.indexOf('http://')===0||path.indexOf('https://')===0?path:new URL(path,SITE_ROOT).href;}
  function apply(root){
    (root||document).querySelectorAll('[data-ns-project-image]').forEach(function(image){
      var path=ARTWORK[image.getAttribute('data-ns-project-image')];
      if(path){image.src=imageUrl(path);if(!image.alt)image.alt='Portada del proyecto';}
    });
  }
  applyProjectTheme();
  window.NS_PROJECT_ARTWORK=ARTWORK;
  window.NS_PROJECT_THEMES={
    overland:'#f0c943',
    'pdc-rebirth':'#762536',
    'pdc-final-chapter':'#762536',
    permamuerte:'#762536',
    parasites:'#e33b42',
    'negative-mc':'#9065ff',
    'proyecto-y':'#f0c943',
    'proyecto-x':'#62d9b0',
    'negative-awards':'#a985ff'
  };
  window.NSApplyProjectArtwork=apply;
  window.NS_PROJECT_ARTWORK_READY=fetch(new URL('assets/site-config.json',SITE_ROOT).href+'?v='+Date.now(),{cache:'no-store'})
    .then(function(response){return response.ok?response.json():null;})
    .then(function(config){
      var pages=config&&config.pages||{};
      Object.keys(pages).forEach(function(page){
        var parts=page.split('/');
        if(parts.length!==3||parts[0]!=='proyectos'||parts[2]!=='index.html')return;
        var ids=ROUTE_IDS[parts[1]];
        if(!ids)return;
        var attrs=pages[page]&&pages[page].attrs||{};
        var imageSource='';
        Object.keys(attrs).some(function(selector){
          var source=attrs[selector]&&attrs[selector].src;
          if(source&&/project-media-frame|#projectMedia/i.test(selector)){imageSource=String(source).trim();return !!imageSource;}
          return false;
        });
        if(imageSource)ids.forEach(function(id){if(!OFFICIAL_ARTWORK[id])ARTWORK[id]=imageSource;});
      });
      apply(document);
      return ARTWORK;
    })
    .catch(function(){apply(document);return ARTWORK;});
  var ROUTE_IDS={
    'overland':['overland'],
    'proyecto-y':['proyecto-y'],
    'parasites':['parasites'],
    'pdc-rebirth':['pdc-rebirth','pc-rebirth'],
    'negative-awards':['negative-awards'],
    'negativemc-episodio-3':['negativemc-ep3','negativemc-2'],
    'proyecto-x':['proyecto-x'],
    'permamuerte':['permamuerte'],
    'pdc-final-chapter':['pdc-final-chapter']
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){apply(document)});
  else apply(document);
})();
