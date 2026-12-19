document.addEventListener('DOMContentLoaded', async () => {
  if (!document.querySelector('link[data-ns-title-rail-fix]')) {
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = 'assets/site-consistency.css?v=20261219-title-rail-fix';
    style.dataset.nsTitleRailFix = 'true';
    document.head.appendChild(style);
  }
  const container = document.querySelector('#projectGrid');
  if (!container) return;
  try {
    if (!window.NS_DATA || !Array.isArray(window.NS_DATA.projects)) return;
    await window.NS_PROJECT_ARTWORK_READY;
    try {
      const response = await fetch('assets/project-registry.json?v=' + Date.now(), { cache: 'no-store' });
      if (response.ok) {
        const extra = await response.json();
        if (Array.isArray(extra)) {
          const ids = new Set(window.NS_DATA.projects.map(project => project.id));
          extra.forEach(project => {
            if (project && project.id && !ids.has(project.id)) {
              window.NS_DATA.projects.push({ ...project, legacy: project.route || '', featured: false });
              ids.add(project.id);
            }
          });
        }
      }
    } catch (_) {}

    const pageRoutes = {
      overland: 'proyectos/overland/index.html',
      'proyecto-y': 'proyectos/proyecto-y/index.html',
      parasites: 'proyectos/parasites/index.html',
      'jujutsu-kaisen': 'proyectos/culling-games/index.html',
      'pc-rebirth': 'proyectos/pdc-rebirth/index.html',
      'negative-awards': 'proyectos/negative-awards/index.html',
      'negativemc-ep3': 'proyectos/negativemc-episodio-3/index.html',
      'proyecto-x': 'proyectos/proyecto-x/index.html',
      permamuerte: 'proyectos/permamuerte/index.html',
      'pdc-final-chapter': 'proyectos/pdc-final-chapter/index.html'
    };
    const phaseOrder = ['Fase 3', 'Fase 2', 'Fase 1', 'No canon'];
    const orderedIds = {
      'Fase 1': ['negativemc', 'negativemc-2', 'proyecto-x', 'negativemc-ep3', 'pc-rebirth', 'proyecto-y'],
      'Fase 2': ['overland', 'parasites'],
      'Fase 3': ['caos-games']
    };
    const projects = window.NS_DATA.projects.filter(project => project && project.id);
    const projectById = new Map(projects.map(project => [project.id, project]));
    const used = new Set();
    const grouped = new Map(phaseOrder.map(phase => [phase, []]));
    for (const phase of phaseOrder.slice(0, 3)) {
      for (const id of orderedIds[phase]) {
        const project = projectById.get(id);
        if (project && !used.has(id)) {
          grouped.get(phase).push(project);
          used.add(id);
        }
      }
    }
    grouped.set('No canon', projects.filter(project => !used.has(project.id)));

    const createCard = (project, phase, index) => {
      const original = window.NS_ORIGINAL_CONTENT?.[project.id];
      const artwork = window.NS_PROJECT_ARTWORK?.[project.id] || project.artwork || '';
      const card = document.createElement('a');
      card.className = 'project-card reveal';
      card.href = pageRoutes[project.id] || project.route || `proyecto.html?id=${encodeURIComponent(project.id)}`;
      card.dataset.phase = phase;
      card.dataset.status = project.status || '';
      card.dataset.projectId = project.id;
      card.dataset.editorSelectable = 'project-card';
      const visual = document.createElement('div');
      visual.className = 'project-card-visual';
      if (artwork) {
        const image = document.createElement('img');
        image.src = artwork;
        image.alt = 'Portada de ' + (project.name || 'proyecto');
        image.dataset.nsProjectImage = project.id;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.onerror = () => { image.style.display = 'none'; };
        visual.appendChild(image);
      }
      const number = document.createElement('span');
      number.className = 'project-card-number';
      number.textContent = String(index).padStart(2, '0');
      visual.appendChild(number);
      const copy = document.createElement('div');
      copy.className = 'project-card-copy';
      const overline = document.createElement('div');
      overline.className = 'project-card-overline';
      const status = document.createElement('span');
      status.className = 'project-card-status' + (/próx|activo|desarrollo|anunciado/i.test(project.status || '') ? ' is-upcoming' : '');
      status.textContent = project.status || 'Proyecto';
      const phaseLabel = document.createElement('span');
      phaseLabel.textContent = phase + ' · ' + (project.type || 'Proyecto');
      overline.append(status, phaseLabel);
      const title = document.createElement('h3');
      title.className = 'project-card-title';
      title.setAttribute('aria-label', project.name || 'Proyecto');
      const titleTrack = document.createElement('span');
      titleTrack.className = 'project-card-title-track';
      const titlePrimary = document.createElement('span');
      titlePrimary.textContent = project.name || 'Proyecto';
      titleTrack.appendChild(titlePrimary);
      title.appendChild(titleTrack);
      const description = document.createElement('p');
      description.textContent = original?.summary || project.summary || '';
      const bottom = document.createElement('div');
      bottom.className = 'project-card-bottom';
      const year = document.createElement('span');
      year.textContent = project.year || '';
      const action = document.createElement('span');
      action.className = 'project-card-open';
      action.innerHTML = 'Explorar proyecto <span aria-hidden="true">↗</span>';
      bottom.append(year, action);
      copy.append(overline, title, description, bottom);
      card.append(visual, copy);
      return card;
    };

    container.replaceChildren();
    let index = 0;
    phaseOrder.forEach((phase, phaseIndex) => {
      const items = grouped.get(phase);
      if (!items.length) return;
      const section = document.createElement('section');
      section.className = 'project-phase-section';
      section.id = 'phase-' + (phase === 'No canon' ? 'no-canon' : phase.toLowerCase().replace(/\s+/g, '-'));
      section.dataset.phaseSection = phase;

      const heading = document.createElement('div');
      heading.className = 'project-phase-heading';
      const headingTop = document.createElement('div');
      headingTop.className = 'project-phase-heading-top';
      const kicker = document.createElement('span');
      kicker.className = 'eyebrow';
      kicker.textContent = phase === 'No canon' ? 'FUERA DE LA CONTINUIDAD OFICIAL' : 'UNIVERSO CINEMATOGRÁFICO DEL CAOS';
      const phaseNo = document.createElement('span');
      phaseNo.className = 'project-phase-index';
      phaseNo.textContent = phase === 'No canon' ? 'ARCHIVO / EXTRA' : String(phaseIndex + 1).padStart(2, '0') + ' / 03';
      headingTop.append(kicker, phaseNo);
      const title = document.createElement('h2');
      title.textContent = phase;
      const description = document.createElement('p');
      description.textContent = phase === 'No canon'
        ? 'Experiencias independientes, colaboraciones y proyectos que forman parte del archivo del estudio.'
        : 'Proyectos que comparten una etapa de desarrollo y una continuidad creativa.';
      heading.append(headingTop, title, description);

      const layout = document.createElement('div');
      layout.className = 'project-phase-layout';
      items.forEach(project => layout.appendChild(createCard(project, phase, ++index)));
      section.append(heading, layout);
      container.appendChild(section);
    });

    const countLabel = document.querySelector('[data-project-count]');
    if (countLabel) countLabel.textContent = `${index} proyectos en el archivo`;
    container.querySelectorAll('.reveal').forEach(card => card.classList.add('in'));
    const refreshProjectTitles = () => {
      container.querySelectorAll('.project-card-title').forEach(title => {
        const track = title.querySelector('.project-card-title-track');
        const first = track?.firstElementChild;
        if (!track || !first) return;
        track.querySelectorAll('[data-title-copy]').forEach(copy => copy.remove());
        title.classList.remove('is-marquee');
        track.style.removeProperty('--title-duration');
        requestAnimationFrame(() => {
          if (first.scrollWidth <= title.clientWidth + 2) return;
          const copy = first.cloneNode(true);
          copy.setAttribute('aria-hidden', 'true');
          copy.dataset.titleCopy = 'true';
          track.appendChild(copy);
          const distance = first.getBoundingClientRect().width + 36;
          track.style.setProperty('--title-duration', Math.max(9, distance / 34) + 's');
          title.classList.add('is-marquee');
        });
      });
    };
    refreshProjectTitles();
    if (window.ResizeObserver) {
      const titleResizeObserver = new ResizeObserver(refreshProjectTitles);
      container.querySelectorAll('.project-card-title').forEach(title => titleResizeObserver.observe(title));
    } else window.addEventListener('resize', refreshProjectTitles, { passive: true });
    window.NSApplyProjectArtwork?.(document);
    document.dispatchEvent(new Event('projects-rendered'));
  } catch (error) {
    console.error('NegativeStudios projects:', error);
  }
});
