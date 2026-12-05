import { identity } from './data.js';

export function filterProjects(list, category = 'All', query = '') {
  const needle = query.trim().toLocaleLowerCase();
  return list.filter(project => {
    const categoryMatches = category === 'All' || project.category === category;
    const searchText = [project.title, project.summary, project.kind, ...project.tags].join(' ').toLocaleLowerCase();
    return categoryMatches && (!needle || searchText.includes(needle));
  });
}

export function resolveRoute(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { page: 'home' };
  if (['projects', 'experience', 'resume', 'contact', 'cloud-devops'].includes(path.slice(1))) return { page: path.slice(1) };
  const match = path.match(/^\/projects\/([a-z0-9-]+)$/);
  if (match) return { page: 'project', slug: match[1] };
  return { page: 'not-found' };
}

export function validateContact({ name = '', email = '', message = '' } = {}) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (!message.trim()) errors.message = 'Please enter a message.';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function buildMailto({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio enquiry from ${name.trim()}`);
  const body = encodeURIComponent(`${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`);
  return `mailto:${identity.email}?subject=${subject}&body=${body}`;
}

export function scrollProgress(y, maxY) {
  if (maxY <= 0) return 1;
  return Math.min(1, Math.max(0, y / maxY));
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
