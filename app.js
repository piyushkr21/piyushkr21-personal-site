import { identity as me, metrics, projects, labs, skills, recognitions, experience, education } from './data.js';
import { filterProjects, resolveRoute, validateContact, buildMailto, escapeHtml } from './utils.js';
import { initMotion } from './motion.js';

const root = document.querySelector('#app');
const state = { category: 'All', query: '', menuOpen: false };
const arrow = '<span aria-hidden="true">↗</span>';
const tags = items => items.map(item => `<span class="tag">${escapeHtml(item)}</span>`).join('');

function header() {
  return `<header class="site-header" id="top"><a class="wordmark" href="/" data-nav aria-label="Piyush Kumar, home">PIYUSH<span>®</span></a>
    <nav class="desktop-nav" aria-label="Main navigation"><a href="/#work" data-nav>Work</a><a href="/#about" data-nav>About</a><a href="/#journey" data-nav>Journey</a><a href="/#contact" data-nav>Contact</a></nav>
    <div class="header-actions"><button class="motion-toggle" type="button" data-motion-toggle aria-label="Show the completed page" title="Show the completed page"><span aria-hidden="true">◫</span><span class="motion-label">Motion on</span></button><button class="rebuild" type="button" data-rebuild title="Rebuild the portfolio on the page">↺ <span>Rebuild page</span></button><a class="talk-link" href="/#contact" data-nav>Let's talk ${arrow}</a><button class="menu-button" type="button" data-menu aria-label="Open navigation menu" aria-expanded="false"><span></span><span></span><span></span></button></div>
    <div class="scroll-line" aria-hidden="true"><span id="scroll-progress"></span></div></header>
    <div class="menu-overlay" id="menu-overlay" hidden><div class="menu-head"><strong>PIYUSH ®</strong><button type="button" data-menu aria-label="Close navigation menu">✕</button></div><p>EXPLORE THE PORTFOLIO</p><nav aria-label="Mobile navigation"><a href="/#work" data-nav><small>01</small> Work</a><a href="/#about" data-nav><small>02</small> About</a><a href="/#journey" data-nav><small>03</small> Journey</a><a href="/#contact" data-nav><small>04</small> Contact</a><a href="/cloud-devops" data-nav><small>05</small> Cloud & DevOps</a></nav><a class="menu-email" href="mailto:${me.email}">${me.email}</a><p>Open to cloud and DevOps internships.</p></div>`;
}

function footer() {
  return `<footer class="site-footer"><a class="wordmark" href="/" data-nav>PIYUSH<span>®</span></a><span>© ${new Date().getFullYear()} PIYUSH KUMAR · BUILT WITH INTENT.</span><a href="${me.github}" target="_blank" rel="noopener noreferrer">GITHUB ${arrow}</a><a href="/#home" data-nav>BACK TO TOP ↑</a></footer>`;
}

function cover(project) {
  const art = { skillbridge: '<div class="art-ui"><div class="art-top">SKILLBRIDGE <span>● ● ●</span></div><div class="art-big">TURN WORK<br>INTO PROOF.</div><div class="art-bars"><i></i><i></i><i></i></div></div>', twotier: '<div class="art-architecture"><div class="art-node">WEB<br><small>PUBLIC</small></div><div class="art-connector"></div><div class="art-node">DATA<br><small>PRIVATE</small></div></div>', gainwell: '<div class="art-chart"><small>FLEET / PERFORMANCE</small><div class="chart-bars"><i></i><i></i><i></i><i></i><i></i><i></i></div><b>GAINWELL<span> CAT</span></b></div>', haven: '<div class="art-haven"><small>HOSTEL INTELLIGENCE</small><b>HAVEN<span>✦</span></b><div class="haven-grid"><i></i><i></i><i></i><i></i></div></div>' };
  return `<div class="project-cover ${project.cover}" role="img" aria-label="Illustrative cover art for ${escapeHtml(project.title)}">${art[project.cover]}<span class="cover-category">${escapeHtml(project.category)}</span><span class="cover-note">CONCEPT COVER</span></div>`;
}

function projectCard(project) {
  return `<article class="project-card" data-project-card><button class="cover-button" type="button" data-quick="${project.slug}" aria-label="Quick view ${escapeHtml(project.title)}">${cover(project)}</button><div class="project-meta"><span>${project.number} / ${escapeHtml(project.kind)}</span><a href="${project.repo}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(project.title)} source code">${arrow}</a></div><h3><a href="/projects/${project.slug}" data-nav>${escapeHtml(project.title)}</a></h3><p>${escapeHtml(project.summary)}</p><div class="tags">${tags(project.tags)}</div><div class="card-actions"><button type="button" data-quick="${project.slug}">QUICK VIEW <b>+</b></button><a href="/projects/${project.slug}" data-nav>CASE STUDY ${arrow}</a></div></article>`;
}

function projectExplorer(full = false) {
  const shown = filterProjects(projects, state.category, state.query);
  const categories = ['All', 'Cloud', 'AI', 'Web'];
  return `<div class="project-explorer" data-explorer><div class="explorer-controls"><div class="filters" aria-label="Filter projects">${categories.map(c => `<button type="button" data-filter="${c}" aria-pressed="${state.category === c}">${c}</button>`).join('')}</div><label class="search-wrap"><span class="sr-only">Search projects</span><span aria-hidden="true">⌕</span><input type="search" data-search aria-label="Search projects" placeholder="Search projects" value="${escapeHtml(state.query)}"></label></div><p class="result-count" role="status">${shown.length} project${shown.length === 1 ? '' : 's'} found</p><div class="project-grid">${shown.map(projectCard).join('') || '<p class="empty-state">No projects match. Try another search or category.</p>'}</div>${!full ? `<a class="all-projects-button" href="/projects" data-nav>VIEW ALL ${projects.length} PROJECTS <span>+</span></a>` : ''}</div>`;
}

function recognitionList() { return `<ol class="recognition-list">${recognitions.map((r,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><strong>${escapeHtml(r.title)}</strong><p>${escapeHtml(r.subtitle)}</p></li>`).join('')}</ol>`; }

function educationCard() { return `<article class="education-card"><span class="kicker">EDUCATION</span><h3>${education.university}</h3><p>${education.degree}<br><strong>${education.specialization}</strong></p><div class="education-dates"><span>${education.dates}</span><span>${education.location}</span></div><div class="cgpa"><strong>${education.cgpa}</strong><span>CGPA</span></div><p class="minor">${education.minor}</p></article>`; }

function hero() {
  return `<section class="hero build-section" id="home" aria-labelledby="hero-title"><div class="hero-bg-word" aria-hidden="true">PORTFOLIO</div><div class="hero-top"><p><strong>${me.eyebrow}</strong><br>${me.focus}</p><p><span class="status-dot"></span> ${me.availability}</p></div><div class="hero-grid"><div class="hero-copy"><p class="script">Hello, I'm</p><h1 id="hero-title">PIYUSH<span>.</span></h1><h2>CLOUD &<br>DEVOPS<br>ENGINEER.</h2><p class="hero-intro">${me.intro}</p><a class="primary-button" href="#work" data-nav>Explore my work <span>↓</span></a><a class="text-link" href="#contact" data-nav>Get in touch ${arrow}</a><span class="location">⌖ ${me.location}</span></div><div class="portrait-wrap"><img src="/assets/portrait.png" alt="Portrait of Piyush Kumar" width="896" height="1456"></div><aside class="hero-metrics" aria-label="Selected project and campus outcomes"><p>Good systems.<br>Measurable work.</p>${metrics.map(m=>`<div class="metric"><strong>${m.value}</strong><span>${m.label}</span></div>`).join('')}<a href="/resume" data-nav>⇩ &nbsp; VIEW RESUME</a></aside></div><div class="hero-bottom"><span>BUILT WITH INTENT</span><span>SCROLL TO DISCOVER ↓</span><span>CLOUD · DEVOPS · OPEN SOURCE</span></div></section>`;
}

function home() {
  return `${hero()}<section class="section work-section build-section" id="work" aria-labelledby="work-title"><div class="section-header"><div><span class="kicker">01 / SELECTED WORK</span><h2 id="work-title">WORK THAT<br><em>SPEAKS.</em></h2></div><a class="section-link" href="/projects" data-nav>ALL PROJECTS ${arrow}</a></div>${projectExplorer()}</section>
  <section class="tech-strip build-section" aria-label="Technologies I use"><span>TOOLS IN MY WORK</span><div>${['AWS','TERRAFORM','DOCKER','JENKINS','KUBERNETES','ANSIBLE'].map(x=>`<strong>✦ ${x}</strong>`).join('')}</div></section>
  <section class="section recognition-section build-section" id="recognition" aria-labelledby="recognition-title"><div class="recognition-lead"><span class="kicker">SELECTED MILESTONES</span><p>THE WORK.<br><strong>THE RECOGNITION.</strong></p></div><div class="recognition-main"><h2 id="recognition-title">SMALL WINS.<br><em>BIG MOMENTUM.</em></h2><p>Learning in public, building in the cloud, and helping a developer community grow.</p><a class="section-link" href="/experience" data-nav>THE FULL JOURNEY ${arrow}</a>${recognitionList()}</div></section>
  <section class="section feature-section build-section" id="inside-the-build" aria-labelledby="feature-title"><div class="feature-top"><div><span class="kicker">INSIDE THE BUILD / SKILLBRIDGE</span><h2 id="feature-title">FROM IDEA.<br><em>TO IMPACT.</em></h2><p>SkillBridge connects real project work to career evidence and turns study material into a focused plan.</p></div><a href="/projects/skillbridge" data-nav class="feature-art" aria-label="Explore SkillBridge case study"><div class="feature-art-grid"><span>SKILLBRIDGE / AWS</span><strong>BUILD.<br>PROVE.<br>GROW.</strong><span>VIEW CASE STUDY ↗</span></div></a></div><div class="feature-steps"><article><span>01</span><h3>DISCOVER</h3><p>Explore public project evidence and see which skills it demonstrates.</p></article><article><span>02</span><h3>PLAN</h3><p>Turn gaps into a practical Proof Sprint and a focused study path.</p></article><article><span>03</span><h3>DEPLOY</h3><p>Run the product through a cloud-backed student journey on AWS.</p></article></div><div class="feature-ticker">REACT + TYPESCRIPT <span>·</span> AWS CDK <span>·</span> COGNITO + LAMBDA</div></section>
  <section class="section about-section build-section" id="about" aria-labelledby="about-title"><span class="kicker">02 / BEHIND THE BUILD</span><h2 id="about-title">NOT JUST CODE.<br><em>THE SYSTEM BEHIND IT.</em></h2><div class="about-grid"><div class="about-copy"><p>I’m a Computer Science undergraduate specializing in Data Science at Aditya University. I’m building practical skills across cloud infrastructure, Linux, containers, CI/CD, and infrastructure as code.</p><p>As a Google Campus Ambassador, I also organized events and shared tools that helped students explore technology and career opportunities.</p><div class="process-grid">${[['01','THE PROBLEM','Understand the workload and the people using it.'],['02','THE SYSTEM','Map infrastructure, security, and delivery paths.'],['03','THE BUILD','Automate repeatable steps and ship a working version.'],['04','THE POLISH','Monitor, simplify, and improve reliability.']].map(([n,h,p])=>`<article><span>${n}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></div><div class="toolkit"><div class="toolkit-head"><span class="kicker">WHAT I WORK WITH</span><h3>ENGINEERING TOOLKIT</h3><a href="/cloud-devops" data-nav>DEVOPS PROJECTS ${arrow}</a></div>${skills.map((s,i)=>`<details ${i===0?'open':''}><summary>${s.name}<span>+</span></summary><div class="tags">${tags(s.items)}</div></details>`).join('')}</div></div></section>
  <section class="section journey-section build-section" id="journey" aria-labelledby="journey-title"><div class="section-header"><div><span class="kicker">03 / THE JOURNEY</span><h2 id="journey-title">KEEP BUILDING.<br><em>KEEP LEARNING.</em></h2></div><a class="section-link" href="/experience" data-nav>FULL EXPERIENCE ${arrow}</a></div><div class="journey-grid"><div class="journey-list">${experience.map((e,i)=>`<details open><summary><span>${e.dates}</span><strong>${e.title}</strong><em>${e.organization}</em><b>+</b></summary><div><p>${e.location}</p><ul>${e.bullets.map(b=>`<li>${b}</li>`).join('')}</ul></div></details>`).join('')}</div>${educationCard()}</div></section>
  <section class="section contact-section build-section" id="contact" aria-labelledby="contact-title"><div class="contact-left"><span class="kicker">04 / WHAT'S NEXT</span><h2 id="contact-title">LET'S BUILD<br><em>SOMETHING<br>REAL.</em></h2><p>Have an internship, project, or idea worth discussing? I’d love to hear about it.</p><a class="contact-cta" href="mailto:${me.email}"><span>↗</span> START A CONVERSATION</a></div><div class="contact-links"><a href="mailto:${me.email}"><span>✉</span><small>EMAIL</small><strong>${me.email}</strong>${arrow}</a><a href="${me.github}" target="_blank" rel="noopener noreferrer"><span>◉</span><small>GITHUB</small><strong>@piyushkr21</strong>${arrow}</a><a href="${me.linkedin}" target="_blank" rel="noopener noreferrer"><span>in</span><small>LINKEDIN</small><strong>Piyush Kumar</strong>${arrow}</a><a href="/resume" data-nav><span>⇩</span><small>RESUME</small><strong>View or download</strong>${arrow}</a></div><a class="contact-poster" href="/contact" data-nav><span>PIYUSH® / SELECTED WORK</span><strong>MAKE IT<br><em>WORK.</em></strong><b>↗</b></a></section>`;
}

function pageHero(label, title, description, back = '/') { return `<div class="subpage-hero build-section"><a href="${back}" data-nav class="back-link">← ${back === '/' ? 'BACK TO HOME' : 'ALL PROJECTS'}</a><span class="kicker">${label}</span><h1>${title}</h1><p>${description}</p></div>`; }

function projectsPage() { return `${pageHero('CLOUD / AI / WEB', 'BUILDING<br><em>WHAT’S NEXT.</em>', 'From AWS infrastructure to useful applications. Explore the work and the systems underneath.')}<section class="section archive-section build-section"><span class="kicker">PROJECT ARCHIVE</span><h2>ALL THE WORK.</h2>${projectExplorer(true)}</section>`; }

function projectPage(slug) {
  const p = projects.find(item => item.slug === slug);
  if (!p) return notFound();
  const next = projects[(projects.indexOf(p)+1)%projects.length];
  return `${pageHero(`PROJECT ${p.number} / ${p.category.toUpperCase()}`, `${escapeHtml(p.title.toUpperCase())}<em>.</em>`, escapeHtml(p.summary), '/projects')}<section class="section detail-section build-section"><div class="detail-actions">${p.live?`<a class="primary-button" href="${p.live}" target="_blank" rel="noopener noreferrer">VISIT PROJECT ${arrow}</a>`:''}<a class="outline-button" href="${p.repo}" target="_blank" rel="noopener noreferrer">SOURCE CODE ${arrow}</a></div><div class="detail-cover">${cover(p)}</div><div class="detail-overview"><div><span class="kicker">MY ROLE</span><p>${escapeHtml(p.role)}</p></div><div><span class="kicker">THE PROJECT</span><h2>${escapeHtml(p.kind)}.</h2><p>${escapeHtml(p.detail)}</p></div></div><div class="detail-work"><span class="kicker">WHAT I BUILT</span><h2>THE WORK<br>IN DETAIL.</h2><ul>${p.bullets.map(b=>`<li>${escapeHtml(b)}</li>`).join('')}</ul><span class="kicker">TOOLS & TECHNOLOGIES</span><div class="tags">${tags(p.tags)}</div></div><a class="next-project" href="/projects/${next.slug}" data-nav><span>NEXT PROJECT</span><strong>${escapeHtml(next.title.toUpperCase())}</strong>${arrow}</a></section>`;
}

function experiencePage() { return `${pageHero('EXPERIENCE / EDUCATION / MILESTONES','KEEP MOVING.<br><em>KEEP MAKING.</em>','Campus leadership, cloud projects, and the education behind my engineering practice.')}<section class="section experience-section build-section"><span class="kicker">EXPERIENCE</span>${experience.map((e,i)=>`<article class="experience-card"><span>0${i+1} / ${e.dates}</span><h2>${e.title}</h2><h3>${e.organization.toUpperCase()}</h3><p>${e.location}</p><ul>${e.bullets.map(b=>`<li>${b}</li>`).join('')}</ul></article>`).join('')}<span class="kicker">EDUCATION</span>${educationCard()}<div class="milestones"><span class="kicker">SELECTED RECOGNITION</span><h2>MOMENTS<br><em>THAT MATTER.</em></h2>${recognitionList()}</div></section>`; }

function resumePage() { return `${pageHero('RESUME / PIYUSH KUMAR','THE WORK<br><em>ON PAPER.</em>','Cloud projects, technical skills, campus leadership, and education in one place.')}<section class="section resume-section build-section"><div class="resume-actions"><a class="primary-button" href="/assets/Piyush-Kumar-Resume.pdf" download>DOWNLOAD PDF ⇩</a><a class="outline-button" href="/assets/Piyush-Kumar-Resume.pdf" target="_blank" rel="noopener noreferrer">OPEN PDF ${arrow}</a></div><div class="resume-preview"><div><span>PIYUSH KUMAR</span><strong>CLOUD & DEVOPS<br>ENGINEER.</strong><p>PROJECTS · SKILLS · EXPERIENCE · EDUCATION</p></div><p>Open the PDF for the full résumé and selectable text.</p></div></section>`; }

function contactPage() { return `${pageHero('CONTACT / YOUR NEXT IDEA','LET’S MAKE<br><em>IT REAL.</em>','A role, collaboration, or interesting problem: send me the details and let’s start a conversation.')}<section class="section contact-page build-section"><div><span class="kicker">START A CONVERSATION</span><h2>TELL ME<br><em>YOUR STORY.</em></h2><a class="contact-email" href="mailto:${me.email}">${me.email} ${arrow}</a><div class="social-row"><a href="${me.github}" target="_blank" rel="noopener noreferrer">GITHUB ${arrow}</a><a href="${me.linkedin}" target="_blank" rel="noopener noreferrer">LINKEDIN ${arrow}</a></div><p>This form opens a draft in your email app for you to review and send.</p></div><form id="contact-form" novalidate><label>Your name<input name="name" autocomplete="name" placeholder="What should I call you?" required></label><label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label><label>What's on your mind?<textarea name="message" rows="7" placeholder="Tell me about the role, project, or idea..." required></textarea></label><button class="primary-button" type="submit">OPEN EMAIL DRAFT ${arrow}</button><p role="status" id="form-status">Prefer a direct link? <a href="mailto:${me.email}">${me.email}</a></p></form></section>`; }

function labsPage() { return `${pageHero('CLOUD / DEVOPS / PUBLIC WORK','BUILDING<br><em>IN THE CLOUD.</em>','Infrastructure notes, deployment experiments, and automation work from my public GitHub repositories.')}<section class="section labs-section build-section"><div class="section-header"><div><span class="kicker">CLOUD & DEVOPS PROJECTS</span><h2>THE CLOUD LAB.</h2></div><a class="section-link" href="${me.github}" target="_blank" rel="noopener noreferrer">GITHUB PROFILE ${arrow}</a></div><div class="labs-grid">${labs.map((l,i)=>`<article class="lab-card"><span>0${i+1} / ${l.category}</span><h3>${l.title}</h3><p>${l.summary}</p><div class="tags">${tags(l.tags)}</div><a href="${l.repo}" target="_blank" rel="noopener noreferrer">VIEW REPOSITORY ${arrow}</a></article>`).join('')}</div></section>`; }

function notFound() { return `${pageHero('404 / PAGE NOT FOUND','LOST IN<br><em>THE CLOUD.</em>','That page is not available. Let’s get you back to the portfolio.')}<section class="section"><a class="primary-button" href="/" data-nav>BACK TO HOME ${arrow}</a></section>`; }

function quickDialog(slug) {
  const p = projects.find(item => item.slug === slug); if (!p) return;
  const dialog = document.createElement('dialog'); dialog.className = 'quick-dialog';
  dialog.innerHTML = `<div class="dialog-head"><span class="kicker">${p.category.toUpperCase()} / PROJECT OVERVIEW</span><button type="button" data-close-dialog aria-label="Close project overview">✕</button></div><h2>${escapeHtml(p.title.toUpperCase())}.</h2><p>${escapeHtml(p.summary)}</p>${cover(p)}<span class="kicker">MY ROLE</span><p>${escapeHtml(p.role)}</p><ul>${p.bullets.map(b=>`<li>${escapeHtml(b)}</li>`).join('')}</ul><div class="tags">${tags(p.tags)}</div><div class="dialog-actions"><a href="/projects/${p.slug}" data-nav>FULL CASE STUDY ${arrow}</a><a href="${p.repo}" target="_blank" rel="noopener noreferrer">SOURCE CODE ${arrow}</a></div>`;
  document.body.append(dialog); dialog.addEventListener('close', () => dialog.remove(), { once: true }); dialog.showModal();
}

function render() {
  const route = resolveRoute(location.pathname);
  const pages = { home, projects: projectsPage, experience: experiencePage, resume: resumePage, contact: contactPage, 'cloud-devops': labsPage, 'not-found': notFound };
  const content = route.page === 'project' ? projectPage(route.slug) : (pages[route.page] || notFound)();
  root.innerHTML = `${header()}<main id="main">${content}</main>${footer()}<div class="agent-layer" aria-hidden="true"></div><div class="motion-hint"><span class="status-dot"></span> AGENTS BUILD THIS PAGE <b>↕ SCROLL</b></div>`;
  document.title = route.page === 'home' ? 'Piyush Kumar | Cloud & DevOps Engineer' : `${route.page === 'project' ? projects.find(p=>p.slug===route.slug)?.title || 'Project' : route.page.replace('-', ' ').toUpperCase()} | Piyush Kumar`;
  initMotion();
  if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
}

document.addEventListener('click', event => {
  const nav = event.target.closest('a[data-nav]');
  if (nav && nav.origin === location.origin) {
    event.preventDefault(); const href = nav.getAttribute('href'); const url = new URL(href, location.origin);
    document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
    if (url.pathname !== location.pathname) { history.pushState({}, '', url.pathname + url.hash); state.category = 'All'; state.query = ''; window.scrollTo(0, 0); render(); }
    else { history.pushState({}, '', url.pathname + url.hash); document.querySelector(url.hash || '#top')?.scrollIntoView({ behavior: 'smooth' }); }
    closeMenu(); return;
  }
  const menu = event.target.closest('[data-menu]'); if (menu) { toggleMenu(); return; }
  const filter = event.target.closest('[data-filter]'); if (filter) { state.category = filter.dataset.filter; updateExplorer(); return; }
  const quick = event.target.closest('[data-quick]'); if (quick) { quickDialog(quick.dataset.quick); return; }
  if (event.target.closest('[data-close-dialog]')) event.target.closest('dialog')?.close();
});
document.addEventListener('input', event => { if (event.target.matches('[data-search]')) { state.query = event.target.value; updateExplorer(false); } });
document.addEventListener('submit', event => {
  if (event.target.id !== 'contact-form') return;
  event.preventDefault(); const form = event.target; const fields = Object.fromEntries(new FormData(form)); const result = validateContact(fields);
  const status = form.querySelector('#form-status');
  if (!result.valid) { status.textContent = Object.values(result.errors).join(' '); status.classList.add('form-error'); return; }
  status.textContent = 'Opening your email app with a draft for you to review.'; status.classList.remove('form-error');
  window.location.href = buildMailto(fields);
});
window.addEventListener('popstate', render);

function updateExplorer(replaceInput = true) {
  const current = document.querySelector('[data-explorer]'); if (!current) return;
  const focus = document.activeElement?.matches('[data-search]'); const pos = focus ? document.activeElement.selectionStart : null;
  current.outerHTML = projectExplorer(location.pathname === '/projects');
  if (focus && !replaceInput) { const input = document.querySelector('[data-search]'); input.focus(); input.setSelectionRange(pos, pos); }
}
function toggleMenu() { const overlay = document.querySelector('#menu-overlay'); const open = overlay.hidden; overlay.hidden = !open; document.body.classList.toggle('menu-open', open); document.querySelector('.menu-button')?.setAttribute('aria-expanded', String(open)); }
function closeMenu() { const overlay = document.querySelector('#menu-overlay'); if (overlay) overlay.hidden = true; document.body.classList.remove('menu-open'); document.querySelector('.menu-button')?.setAttribute('aria-expanded', 'false'); }

render();
