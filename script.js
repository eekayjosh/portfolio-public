const grid = document.querySelector('#project-grid');
const filters = document.querySelectorAll('.filter');

function renderProjects(filter = 'all') {
  const visible = filter === 'all' ? projects : projects.filter((project) => project.type === filter);
  grid.innerHTML = visible.map((project) => `
    <article class="project-card ${project.tone}" data-type="${project.type}">
      <div class="project-art"><span class="art-label">${project.label}</span><span class="art-mark">${project.mark}</span><span class="art-line"></span></div>
      <div class="project-meta"><div><h3>${project.title}</h3><p>${project.description}</p></div><span>${project.year}</span></div>
    </article>
  `).join('');
}

filters.forEach((button) => button.addEventListener('click', () => {
  filters.forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  renderProjects(button.dataset.filter);
}));

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

document.querySelector('#year').textContent = new Date().getFullYear();
renderProjects();
