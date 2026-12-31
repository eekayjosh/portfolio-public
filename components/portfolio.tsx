'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { projects, site, type Project } from '../content';

const filters = ['all', 'Mobile Apps', 'UI Components', 'Case Study'] as const;

function Icon({ src, size = 24 }: { src: string; size?: number }) {
  return <img className="icon" src={src} alt="" width={size} height={size} />;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      {project.coverImage && <img src={project.coverImage} alt={project.coverAlt || ''} loading="lazy" />}
      <div className="project-details">
        <h3>{project.title}</h3>
        <span className="project-category">{project.category}</span>
        {project.description && <p>{project.description}</p>}
        {project.url && (
          <a className="icon-link" href={project.url} aria-label={`View ${project.title}`}>
            View project <Icon src="/assets/icons/external.svg" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('all');
  const [clock, setClock] = useState('');
  const passRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useRef(false);
  const work = useMemo(() => projects.filter((project) => project.section !== 'lab'), []);
  const experiments = useMemo(() => projects.filter((project) => project.section === 'lab'), []);
  const visibleWork = activeFilter === 'all' ? work : work.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = media.matches;
    const update = () => {
      reducedMotion.current = media.matches;
      setClock(new Intl.DateTimeFormat('en', {
        hour: 'numeric', minute: '2-digit', timeZone: site.timeZone,
      }).format(new Date()));
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>('.skip-link, main, footer').forEach((region) => {
      region.inert = menuOpen;
    });
    return () => document.querySelectorAll<HTMLElement>('.skip-link, main, footer').forEach((region) => { region.inert = false; });
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function nudgePass(direction: number) {
    const pass = passRef.current;
    if (!pass || reducedMotion.current) return;
    const offset = direction * 12;
    pass.animate(
      [{ transform: 'rotate(-5deg)' }, { transform: `rotate(${ -5 + offset }deg)` }, { transform: 'rotate(-5deg)' }],
      { duration: 700, easing: 'ease-in-out' },
    );
  }

  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <header className="site-header narrow">
        <nav className={`site-nav${menuOpen ? ' is-menu-open' : ''}`} aria-label="Main navigation">
          <details className="mobile-menu" open={menuOpen} onToggle={(event) => setMenuOpen(event.currentTarget.open)}>
            <summary className="nav-toggle" aria-label="Navigation menu">
              <span className="menu-glyph" aria-hidden="true" />
            </summary>
            <div className="mobile-links">
              {['top', 'about', 'work', 'lab', 'process', 'contact'].map((id) => (
                <a key={id} href={`#${id}`} onClick={closeMenu}>{id[0].toUpperCase() + id.slice(1)}</a>
              ))}
            </div>
          </details>
          <div className="nav-links">
            {['top', 'about', 'work', 'lab', 'contact'].map((id) => <a key={id} href={`#${id}`}>{id[0].toUpperCase() + id.slice(1)}</a>)}
          </div>
          <a className="nav-utility" href="#process" aria-label="Process">Process <Icon src="/assets/icons/down.svg" /></a>
          <div className="header-socials" role="group" aria-label="Social profiles">
            {site.socials.map((social) => social.url ? <a key={social.label} href={social.url} aria-label={social.label}><img src={social.icon} alt="" width="16" height="16" /></a> : <span key={social.label} aria-hidden="true"><img src={social.icon} alt="" width="16" height="16" /></span>)}
          </div>
        </nav>
      </header>

      <main>
        <section className="intro narrow" id="about" aria-labelledby="intro-title">
          <div className="intro-meta">
            <div className="identity"><span className="monogram" aria-hidden="true">EE</span><span>Ekemini Ekwere</span></div>
            <div className="contact-meta"><time>{clock}</time><a className="meta-link icon-link" href="#contact">Contact <Icon src="/assets/icons/external.svg" /></a></div>
          </div>
          <h1 id="intro-title" className="lead">I design interfaces and build them for the web. I like working through an idea from the first sketch to a prototype you can click, test, and use.</h1>
          <p className="intro-support">My focus is product design and frontend development. I’m building a collection of case studies and small experiments that show what goes into the work.</p>
          <div className="intro-action"><a className="button" href="#contact">Get in touch <span className="green-dot" aria-hidden="true" /></a></div>
        </section>

        <section className="work wide" id="work" aria-labelledby="work-title">
          <div className="section-heading work-heading"><h2 id="work-title">My Works</h2><div className="filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => <button key={filter} type="button" data-filter={filter} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter === 'all' ? 'All' : filter}</button>)}
          </div></div>
          <div className="project-grid">{visibleWork.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
          <p className="sr-only" role="status">{visibleWork.length} {visibleWork.length === 1 ? 'project' : 'projects'} shown</p>
          {!visibleWork.length && <div className="empty-state"><p>{activeFilter === 'all' ? 'Case studies are in progress.' : `No ${activeFilter} projects yet.`}</p></div>}
        </section>

        <section className="lab narrow" id="lab" aria-labelledby="lab-title"><h2 id="lab-title" className="section-label">Lab</h2>{experiments.length ? <div className="project-grid lab-grid">{experiments.map((project) => <ProjectCard key={project.title} project={project} />)}</div> : <p className="lab-empty">A space for small builds and interface experiments. First experiments coming soon.</p>}</section>

        <section className="process narrow" id="process" aria-labelledby="process-title"><h2 id="process-title" className="section-label">My process</h2><p className="lead">I start by figuring out what someone needs to do and where they get stuck. That gives me something concrete to design around and a way to tell whether the prototype helps.</p><ol className="process-panel">{[['Understand', 'Clarify who it’s for and what they need to do.'], ['Structure', 'Map the flow and account for the tricky states.'], ['Design', 'Make the interface and test the important decisions.'], ['Build', 'Turn the design into something people can try.']].map(([title, copy], index) => <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol></section>
      </main>

      <footer className="contact wide" id="contact" aria-labelledby="contact-title"><div className="contact-copy"><h2 id="contact-title">Let’s talk about<br />what you’re building.</h2><p>Contact details will be added when the portfolio launches.</p></div><div className="pass-wrap"><button ref={passRef} className="pass" type="button" aria-label="Swing the portfolio pass" onClick={() => nudgePass(-1)}><span className="pass-hole" /><span className="pass-mark">EE</span><span className="pass-name">Ekemini<br />Ekwere</span><span className="pass-role">Design &amp; development</span></button><span className="sr-only">Drag, tap, or use the left and right arrow keys.</span></div><div className="footer-details"><a className="meta-link icon-link" href="#top">Back to top <Icon src="/assets/icons/up.svg" /></a><p>© {new Date().getFullYear()} Ekemini Ekwere</p></div><time className="footer-clock">{clock}</time></footer>
    </>
  );
}
