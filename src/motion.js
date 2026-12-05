import { scrollProgress } from './utils.js';

const agents = [
  ['layout.agent', '#f26b82'], ['type.agent', '#bba4ff'], ['visual.agent', '#71d7de'],
  ['motion.agent', '#f5c77d'], ['grid.agent', '#9be4a2'], ['detail.agent', '#e5a4da'],
  ['system.agent', '#87b6ff'], ['build.agent', '#f29586'], ['copy.agent', '#b9d997'],
  ['polish.agent', '#c8b8f6'], ['ship.agent', '#8fd7c7'], ['review.agent', '#eed7a5']
];
const buildSelector = [
  'h1', 'h2', 'h3', 'p', 'a', 'button',
  '.hero-bg-word', '.portrait-wrap', '.hero-bottom span', '.metric',
  '.project-card', '.project-cover', '.project-meta', '.tags', '.result-count',
  '.search-wrap', '.tech-strip strong', '.recognition-list li',
  '.feature-art', '.feature-steps article', '.toolkit', '.education-card',
  '.contact-poster', '.lab-card', '.resume-preview', '.detail-overview', '.detail-work'
].join(',');
let cleanup = () => {};

export function agentLayout(progress) {
  const p = Math.min(1, Math.max(0, progress));
  const seeds = [[2,10],[92,11],[24,88],[92,60],[2,48],[67,88],[2,72],[92,31],[41,88],[78,88],[2,28],[92,82]];
  return seeds.map(([x,y],i) => ({
    x: Math.max(2, Math.min(92, x + Math.sin(p * 8 + i) * 1.5)),
    y: Math.max(5, Math.min(88, y + Math.cos(p * 7 + i) * 2))
  }));
}

function buildType(element) {
  if (element.matches('.hero-bg-word')) return 'BACKGROUND TYPE';
  if (element.matches('.portrait-wrap')) return 'PORTRAIT';
  if (element.matches('.project-cover,.feature-art')) return 'VISUAL';
  if (element.matches('.project-card,.toolkit,.education-card,.lab-card,.resume-preview,.detail-overview,.detail-work')) return 'PANEL';
  if (element.matches('h1,h2,h3')) return 'HEADING';
  if (element.matches('a,button')) return 'LINK';
  return 'CONTENT';
}

export function initMotion() {
  cleanup();
  const layer = document.querySelector('.agent-layer');
  const progressBar = document.querySelector('#scroll-progress');
  const toggle = document.querySelector('[data-motion-toggle]');
  const rebuild = document.querySelector('[data-rebuild]');
  const hint = document.querySelector('.motion-hint');
  if (!layer || !toggle || !rebuild) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = [...document.querySelectorAll('.build-section')];
  const bySection = new Map(sections.map(section => [section, [...section.querySelectorAll(buildSelector)]]));
  const items = [...bySection.values()].flat();
  let enabled = !reduced && sessionStorage.getItem('piyush-motion-off') !== '1';
  let observer;
  let replayObserver;
  const seenItems = new Set();
  let queue = [];
  const timers = new Set();
  const workers = [];
  const pointer = '<svg viewBox="0 0 18 22" width="16" height="20" fill="none" aria-hidden="true"><path d="M2 1.5v17l4.4-4.6 3.1 6.3 3.1-1.5-3.1-6.2h6.2L2 1.5Z" fill="currentColor" stroke="#09090a" stroke-width="1.6"/></svg>';
  layer.innerHTML = agents.map(([name,color],i) => `<span class="agent-cursor" data-agent="${i}" data-working="false" style="--agent-color:${color}">${pointer}<span class="cursor-text"><strong>${name}</strong><small></small></span></span><span class="build-outline" data-outline="${i}" data-active="false" data-phase="" style="--agent-color:${color}"><span class="outline-label"></span><span class="outline-grid"></span><span class="outline-copy"><span class="typed-text"></span><b class="caret"></b></span><span class="outline-size"></span><i></i><i></i><i></i><i></i></span>`).join('');
  for (let i = 0; i < agents.length; i++) workers.push({
    cursor: layer.querySelector(`[data-agent="${i}"]`),
    frame: layer.querySelector(`[data-outline="${i}"]`),
    target: null,
    runId: 0
  });

  function later(callback, delay) {
    const id = window.setTimeout(() => { timers.delete(id); callback(); }, delay);
    timers.add(id);
  }

  function geometry(worker) {
    const frame = worker.frame;
    const cursor = worker.cursor;
    if (!worker.target) return;
    const box = worker.target.getBoundingClientRect();
    const header = document.querySelector('.site-header')?.offsetHeight || 70;
    const left = Math.max(20, box.left);
    const right = Math.min(window.innerWidth - 20, box.right);
    const top = Math.max(header + 10, box.top);
    const bottom = Math.min(window.innerHeight - 12, box.bottom);
    if (right <= left + 6 || bottom <= top + 6) {
      frame.style.visibility = 'hidden';
      cursor.style.visibility = 'hidden';
      return;
    }
    frame.style.visibility = cursor.style.visibility = '';
    const width = right - left;
    const height = bottom - top;
    frame.style.transform = `translate3d(${left}px,${top - header}px,0)`;
    frame.style.setProperty('--target-width', `${width}px`);
    frame.style.setProperty('--target-height', `${height}px`);
    frame.querySelector('.outline-size').textContent = `${Math.round(width)} × ${Math.round(height)}`;
    cursor.style.transform = `translate3d(${Math.max(8,Math.min(window.innerWidth - 118,right + 4))}px,${Math.max(8,Math.min(window.innerHeight - header - 28,bottom - header - 15))}px,0)`;
  }

  function updateOverlay() {
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollProgress(window.scrollY, maxY);
    progressBar.style.width = `${progress * 100}%`;
    const parks = agentLayout(progress);
    workers.forEach((worker,i) => {
      if (worker.target) geometry(worker);
      else {
        worker.cursor.style.visibility = '';
        worker.cursor.style.transform = `translate3d(${parks[i].x * window.innerWidth / 100}px,${parks[i].y * (window.innerHeight - 70) / 100}px,0)`;
      }
    });
  }

  function commit(worker, runId) {
    const target = worker.target;
    if (!target || !enabled || worker.runId !== runId) return;
    target.dataset.agentState = 'built';
    target.classList.add('just-built');
    worker.frame.dataset.active = 'false';
    worker.frame.dataset.phase = '';
    worker.cursor.dataset.working = 'false';
    worker.cursor.querySelector('small').textContent = '';
    worker.target = null;
    updateOverlay();
    pump();
  }

  function typeText(worker, text, duration, runId) {
    if (worker.runId !== runId || !worker.target) return;
    const typed = worker.frame.querySelector('.typed-text');
    worker.frame.dataset.phase = 'type';
    if (!text) { later(() => commit(worker, runId), 90); return; }
    const started = performance.now();
    function step() {
      if (!enabled || !worker.target || worker.runId !== runId) return;
      const fraction = Math.min(1, (performance.now() - started) / duration);
      typed.textContent = text.slice(0, Math.max(1, Math.ceil(text.length * fraction)));
      if (fraction < 1) later(step, 22);
      else later(() => commit(worker, runId), 70);
    }
    step();
  }

  function assign(worker, target) {
    const runId = ++worker.runId;
    worker.target = target;
    target.dataset.agentState = 'placing';
    const kind = target.dataset.build;
    const frame = worker.frame;
    const style = getComputedStyle(target);
    const text = kind === 'PANEL' || kind === 'VISUAL' || kind === 'PORTRAIT' ? '' : (target.innerText || target.textContent || '').trim().replace(/\s+/g,' ').slice(0,100);
    const typed = frame.querySelector('.typed-text');
    typed.textContent = '';
    typed.style.font = style.font;
    typed.style.color = style.color;
    typed.style.textAlign = style.textAlign;
    frame.querySelector('.outline-label').textContent = kind;
    worker.cursor.querySelector('small').textContent = `BUILDING ${kind}`;
    frame.dataset.phase = 'draw';
    frame.dataset.active = 'true';
    worker.cursor.dataset.working = 'true';
    geometry(worker);
    const width = frame.style.getPropertyValue('--target-width');
    const height = frame.style.getPropertyValue('--target-height');
    frame.style.width = '12px'; frame.style.height = '12px';
    frame.getBoundingClientRect();
    requestAnimationFrame(() => { if (worker.target === target && worker.runId === runId) { frame.style.width = width; frame.style.height = height; } });
    const drawTime = Math.min(350, 175 + target.getBoundingClientRect().width * .1);
    later(() => typeText(worker, text, Math.min(350, Math.max(110, text.length * 4)), runId), drawTime);
  }

  function rearm(target) {
    if (!enabled) return;
    queue = queue.filter(item => item !== target);
    for (const worker of workers) {
      if (worker.target !== target) continue;
      worker.runId++;
      worker.target = null;
      worker.frame.dataset.active = 'false';
      worker.frame.dataset.phase = '';
      worker.cursor.dataset.working = 'false';
      worker.cursor.querySelector('small').textContent = '';
    }
    target.dataset.agentState = 'waiting';
    target.classList.remove('just-built');
    observer?.observe(target);
    pump();
  }

  function pump() {
    if (!enabled || !queue.length) return;
    const header = document.querySelector('.site-header')?.offsetHeight || 70;
    queue = queue.filter(item => {
      if (item.dataset.agentState !== 'waiting') return false;
      if (item.getBoundingClientRect().bottom < header) {
        item.dataset.agentState = 'built';
        return false;
      }
      return true;
    });
    queue.sort((a,b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    for (const worker of workers) {
      if (worker.target || !queue.length) continue;
      assign(worker, queue.shift());
    }
  }

  function observeItems() {
    observer?.disconnect();
    replayObserver?.disconnect();
    seenItems.clear();
    if (!enabled) return;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.target.dataset.agentState !== 'waiting') continue;
        const nearby = bySection.get(entry.target.closest('.build-section')) || [entry.target];
        for (const item of nearby) {
          if (item.dataset.agentState !== 'waiting' || queue.includes(item)) continue;
          const box = item.getBoundingClientRect();
          if (box.top > window.innerHeight + 120 || box.bottom < 0) continue;
          queue.push(item);
          observer.unobserve(item);
        }
      }
      pump();
    }, { rootMargin: '0px 0px 20px 0px', threshold: 0 });
    items.filter(item => item.dataset.agentState === 'waiting').forEach(item => observer.observe(item));
    replayObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) seenItems.add(entry.target);
        else if (seenItems.delete(entry.target)) rearm(entry.target);
      }
    }, { threshold: 0 });
    items.forEach(item => replayObserver.observe(item));
  }

  function setEnabled(value, reset = false) {
    enabled = value && !reduced;
    sessionStorage.setItem('piyush-motion-off', enabled ? '0' : '1');
    observer?.disconnect();
    replayObserver?.disconnect();
    timers.forEach(id => clearTimeout(id)); timers.clear(); queue = [];
    workers.forEach(worker => {
      worker.runId++;
      worker.target = null;
      worker.frame.dataset.active = 'false';
      worker.cursor.dataset.working = 'false';
      worker.cursor.querySelector('small').textContent = '';
    });
    toggle.setAttribute('aria-label', enabled ? 'Show the completed page' : 'Resume page construction');
    toggle.setAttribute('title', enabled ? 'Show the completed page' : 'Resume page construction');
    toggle.querySelector('.motion-label').textContent = enabled ? 'Motion on' : 'Motion off';
    layer.hidden = hint.hidden = !enabled;
    if (!enabled || reset) items.forEach(item => {
      item.dataset.build = buildType(item);
      item.dataset.agentState = enabled ? 'waiting' : 'built';
      item.classList.remove('just-built');
    });
    observeItems(); updateOverlay();
  }

  const onToggle = () => setEnabled(!enabled, !enabled);
  const onRebuild = () => { window.scrollTo({ top: 0, behavior: 'instant' }); setEnabled(true, true); };
  const onScroll = () => window.requestAnimationFrame(updateOverlay);
  toggle.addEventListener('click', onToggle);
  rebuild.addEventListener('click', onRebuild);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  items.forEach(item => { item.dataset.build = buildType(item); item.dataset.agentState = enabled ? 'waiting' : 'built'; });
  setEnabled(enabled);
  cleanup = () => {
    observer?.disconnect(); replayObserver?.disconnect(); timers.forEach(id => clearTimeout(id));
    toggle.removeEventListener('click', onToggle); rebuild.removeEventListener('click', onRebuild);
    window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll);
  };
}
