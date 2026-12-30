const header = document.querySelector('.site-header');
const nav = header.querySelector('.site-nav');

const socialLinks = nav.querySelector('.header-socials');

site.socials.forEach(({ label, url, icon }) => {
  const item = document.createElement(url ? 'a' : 'span');
  if (url) {
    item.href = url;
    item.setAttribute('aria-label', label);
  } else {
    item.setAttribute('aria-hidden', 'true');
  }
  const image = document.createElement('img');
  image.src = icon;
  image.alt = '';
  image.width = image.height = 16;
  item.append(image);
  socialLinks.append(item);
});
socialLinks.hidden = !socialLinks.childElementCount;
if (!site.socials.some(({ url }) => url)) socialLinks.setAttribute('aria-hidden', 'true');

new IntersectionObserver(([entry]) => {
  nav.classList.toggle('is-floating', !entry.isIntersecting);
}).observe(header);

const mobileMenu = nav.querySelector('.mobile-menu');
const menuToggle = mobileMenu.querySelector('summary');
const mobileNav = matchMedia('(max-width: 760px)');

function updateCurrentLink() {
  const current = location.hash || '#top';
  nav.querySelectorAll('a').forEach((link) => {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

mobileNav.addEventListener('change', () => { mobileMenu.open = false; });
mobileMenu.addEventListener('toggle', () => {
  const covered = mobileNav.matches && mobileMenu.open;
  document.querySelectorAll('.skip-link, main, footer').forEach((region) => {
    region.inert = covered;
  });
});
nav.addEventListener('click', (event) => {
  if (mobileNav.matches && mobileMenu.open && event.target === nav) {
    mobileMenu.open = false;
    menuToggle.focus();
    return;
  }
  if (!mobileMenu.open || !event.target.closest('a')) return;
  mobileMenu.open = false;
  menuToggle.focus();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !mobileMenu.open) return;
  mobileMenu.open = false;
  menuToggle.focus();
});
window.addEventListener('hashchange', updateCurrentLink);
updateCurrentLink();

const pass = document.querySelector('.pass');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const restingAngle = -5;
let swing;
let drag;
let dragged = false;

function settlePass(angle) {
  swing?.cancel();
  pass.style.removeProperty('--pass-angle');
  if (reducedMotion.matches) return;

  const offset = angle - restingAngle;
  swing = pass.animate(
    [offset, -offset * 0.48, offset * 0.23, -offset * 0.09, 0].map((step) => ({
      transform: 'rotate(' + (restingAngle + step) + 'deg)',
      easing: 'ease-in-out',
    })),
    { duration: 1050 },
  );
}

function nudgePass(direction) {
  settlePass(restingAngle + direction * (mobileNav.matches ? 6 : 13));
}

pass.disabled = false;
pass.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  dragged = false;
  drag = { id: event.pointerId, start: event.clientX, angle: restingAngle };
  pass.setPointerCapture(event.pointerId);
});
pass.addEventListener('pointermove', (event) => {
  if (event.pointerId !== drag?.id || reducedMotion.matches) return;
  const distance = event.clientX - drag.start;
  if (!dragged && Math.abs(distance) < 5) return;
  dragged = true;
  swing?.cancel();
  const limit = mobileNav.matches ? 8 : 19;
  drag.angle = Math.max(-limit, Math.min(limit, restingAngle - distance * 0.22));
  pass.style.setProperty('--pass-angle', drag.angle + 'deg');
  pass.classList.add('is-dragging');
});

function endDrag(event) {
  if (event.pointerId !== drag?.id) return;
  if (dragged) settlePass(drag.angle);
  drag = undefined;
  pass.classList.remove('is-dragging');
}

pass.addEventListener('pointerup', endDrag);
pass.addEventListener('pointercancel', endDrag);
pass.addEventListener('lostpointercapture', endDrag);
pass.addEventListener('click', (event) => {
  if (!dragged || event.detail === 0) nudgePass(-1);
  dragged = false;
});
pass.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  nudgePass(event.key === 'ArrowLeft' ? 1 : -1);
});
reducedMotion.addEventListener('change', () => settlePass(restingAngle));

const formatter = new Intl.DateTimeFormat('en', {
  hour: 'numeric',
  minute: '2-digit',
  timeZone: site.timeZone,
});

function updateClocks() {
  const now = new Date();
  document.querySelectorAll('[data-clock]').forEach((clock) => {
    clock.textContent = formatter.format(now);
    clock.dateTime = now.toISOString();
    clock.hidden = false;
  });
}

updateClocks();
setInterval(updateClocks, 1000);
document.querySelector('#year').textContent = new Date().getFullYear();

if (site.email) {
  const contactLink = document.querySelector('[data-contact-link]');
  const contactAction = document.querySelector('[data-contact-action]');
  contactLink.querySelector('[data-contact-label]').textContent = site.email;
  contactLink.href = contactAction.href = 'mailto:' + site.email;
  contactAction.hidden = false;
  document.querySelector('[data-contact-note]').hidden = true;
}

function projectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';

  if (project.coverImage) {
    const cover = document.createElement('img');
    cover.src = project.coverImage;
    cover.alt = project.coverAlt || '';
    cover.loading = 'lazy';
    card.append(cover);
  }

  const details = document.createElement('div');
  details.className = 'project-details';

  const title = document.createElement('h3');
  title.textContent = project.title;
  details.append(title);

  const category = document.createElement('span');
  category.className = 'project-category';
  category.textContent = project.category;
  details.append(category);

  if (project.description) {
    const description = document.createElement('p');
    description.textContent = project.description;
    details.append(description);
  }

  if (project.url) {
    const link = document.createElement('a');
    link.href = project.url;
    link.className = 'icon-link';
    link.textContent = 'View project';
    link.append(document.querySelector('#external-icon').content.cloneNode(true));
    link.setAttribute('aria-label', 'View ' + project.title);
    details.append(link);
  }

  card.append(details);
  return card;
}

const work = projects.filter((project) => project.section !== 'lab');
const experiments = projects.filter((project) => project.section === 'lab');
const workGrid = document.querySelector('.work .project-grid');
const filters = document.querySelector('.filters');
const emptyState = document.querySelector('.empty-state');
const emptyStateCopy = emptyState.querySelector('p');

if (work.length) {
  workGrid.replaceChildren(...work.map(projectCard));
  emptyState.hidden = true;
}

filters.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    const shown = category === 'all' ? work : work.filter((project) => project.category === category);
    workGrid.replaceChildren(...shown.map(projectCard));
    filters.querySelectorAll('[data-filter]').forEach((filter) => {
      filter.setAttribute('aria-pressed', String(filter === button));
    });
    if (shown.length) {
      emptyState.hidden = true;
    } else {
      emptyState.hidden = false;
      emptyStateCopy.textContent = category === 'all' ? 'Case studies are in progress.' : `No ${category} projects yet.`;
    }
    document.querySelector('#work-status').textContent = shown.length + (shown.length === 1 ? ' project shown' : ' projects shown');
  });
});

if (experiments.length) {
  const labGrid = document.querySelector('.lab-grid');
  labGrid.replaceChildren(...experiments.map(projectCard));
  labGrid.hidden = false;
  document.querySelector('.lab-empty').hidden = true;
}

const featured = work.filter((project) => project.featured && project.coverImage);

if (featured.length) {
  const section = document.querySelector('.featured');
  const track = section.querySelector('.featured-track');
  track.replaceChildren(...featured.map(projectCard));
  section.hidden = false;
  section.querySelector('.featured-controls').hidden = featured.length < 2;
  section.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => {
      const cardWidth = track.firstElementChild.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).columnGap);
      track.scrollBy({ left: Number(button.dataset.step) * (cardWidth + gap) });
    });
  });
}
