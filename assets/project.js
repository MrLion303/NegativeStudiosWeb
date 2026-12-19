document.addEventListener('DOMContentLoaded',()=>{
  const id=new URLSearchParams(location.search).get('id');
  const dedicatedRoutes={
    'overland':'proyectos/overland/',
    'proyecto-y':'proyectos/proyecto-y/',
    'parasites':'proyectos/parasites/',
    'jujutsu-kaisen':'proyectos/culling-games/',
    'pc-rebirth':'proyectos/pdc-rebirth/',
    'negative-awards':'proyectos/negative-awards/',
    'negativemc-ep3':'proyectos/negativemc-episodio-3/',
    'proyecto-x':'proyectos/proyecto-x/'
  };
  if(dedicatedRoutes[id]){
    location.replace(dedicatedRoutes[id]);
    return;
  }

  const project=window.NS_DATA?.projects?.find(item=>item.id===id);
  const original=window.NS_ORIGINAL_CONTENT?.[id];
  if(window.NS_DATA?.projects?.some(item=>item.id===id&&item.hidden)){location.replace('proyectos.html');return;}
  const set=(selector,value)=>{const el=document.querySelector(selector);if(el)el.textContent=value||'—'};

  if(!project){
    set('#projectName','Proyecto no encontrado');
    set('#projectSummary','La ficha que buscas no existe o cambió de dirección.');
    const legacy=document.querySelector('#legacyLink');
    if(legacy){legacy.href='proyectos.html';legacy.textContent='Volver a proyectos';}
    const commentsBlock=document.querySelector('[data-project-comments]');
    if(commentsBlock) commentsBlock.hidden=true;
    return;
  }

  document.title=`${project.name} — NegativeStudios`;
  const commentsBlock=document.querySelector('[data-project-comments]');
  if(commentsBlock){
    const commentSlug=String(project.id||id||'project').toLowerCase().replace(/[^a-z0-9-]/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'').slice(0,64);
    commentsBlock.dataset.projectSlug=commentSlug.length>=2?commentSlug:'project';
  }
  const summary=original?.summary||project.summary;
  set('#projectName',project.name);
  set('#projectCrumb',project.name);
  set('#projectSummary',summary);
  set('#projectStatus',project.status);
  set('#projectPhase',project.phase);
  set('#projectType',project.type);
  set('#projectMediaLabel',`${project.phase} · ${project.type}`);
  set('#sideStatus',project.status);
  set('#sideType',project.type);
  set('#sidePhase',project.phase);
  set('#sidePeriod',project.dates||project.year);

  const mediaSrc=window.NS_PROJECT_ARTWORK?.[id];
  if(mediaSrc){
    const band=document.querySelector('#projectMediaBand');
    const image=document.querySelector('#projectMedia');
    if(image){
      image.src=mediaSrc;
      image.dataset.nsProjectImage=id;
      image.alt=`Arte oficial de ${project.name}`;
      image.decoding='async';
    }
    if(band) band.hidden=false;
    window.NS_PROJECT_ARTWORK_READY?.then(()=>window.NSApplyProjectArtwork?.(band||document));
  }

  const legacy=document.querySelector('#legacyLink');
  if(legacy) legacy.href=project.legacy||'proyectos.html';

  if(project.collab){
    document.querySelector('#sideCollabWrap').hidden=false;
    set('#sideCollab',project.collab);
  }

  const contentHost=document.querySelector('#projectOriginalContent');
  const renderSection=(section,{subsection=false}={})=>{
    const block=document.createElement('section');
    block.className=subsection?'original-section original-section--nested':'original-section';
    if(section.title){
      const heading=document.createElement(subsection?'h3':'h2');
      heading.textContent=section.title;
      block.appendChild(heading);
    }
    (section.paragraphs||[]).forEach(copy=>{
      const paragraph=document.createElement('p');
      paragraph.textContent=copy;
      block.appendChild(paragraph);
    });
    return block;
  };

  if(contentHost){
    if(original?.sections?.length){
      original.sections.forEach(section=>contentHost.appendChild(renderSection(section)));
    }else{
      const paragraph=document.createElement('p');
      paragraph.textContent=project.summary;
      contentHost.appendChild(paragraph);
    }

    if(original?.subpages?.length){
      const divider=document.createElement('div');
      divider.className='original-interiors-heading';
      const eyebrow=document.createElement('span');
      eyebrow.className='eyebrow';
      eyebrow.textContent='Interiores del proyecto';
      const title=document.createElement('h2');
      title.textContent='Páginas y eventos originales';
      divider.append(eyebrow,title);
      contentHost.appendChild(divider);

      original.subpages.forEach((subpage,index)=>{
        const article=document.createElement('section');
        article.className='original-subpage';
        article.id=`interior-${index+1}`;
        const kicker=document.createElement('span');
        kicker.className='original-subpage-kicker';
        kicker.textContent=String(index+1).padStart(2,'0');
        const heading=document.createElement('h2');
        heading.className='original-subpage-title';
        heading.textContent=subpage.title;
        article.append(kicker,heading);
        (subpage.sections||[]).forEach(section=>article.appendChild(renderSection(section,{subsection:true})));
        contentHost.appendChild(article);
      });
    }
  }

  if(project.videos?.length){
    const videosBlock=document.querySelector('#videosBlock');
    videosBlock.hidden=false;
    const host=document.querySelector('#projectVideos');
    project.videos.forEach(video=>{
      const card=document.createElement('article');
      card.className='video-card';
      const frame=document.createElement('div');
      frame.className='video-frame';
      const iframe=document.createElement('iframe');
      iframe.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}`;
      iframe.title=video.title||`${project.name} — video`;
      iframe.loading='lazy';
      iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen=true;
      const label=document.createElement('div');
      label.className='video-label';
      label.textContent=video.title||'Video oficial';
      frame.appendChild(iframe);
      card.append(frame,label);
      host.appendChild(card);
    });
  }
});
