'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { projects, site, type Project } from '../content';

const filters = ['all', 'Mobile Apps', 'UI Components', 'Case Study'] as const;
const navSections = ['top', 'about', 'work', 'lab', 'contact'] as const;
const navIcons: Record<(typeof navSections)[number], string> = {
  top: '/assets/icons/vuesax-home.svg',
  about: '/assets/icons/vuesax-profile.svg',
  work: '/assets/icons/vuesax-briefcase.svg',
  lab: '/assets/icons/vuesax-magicpen.svg',
  contact: '/assets/icons/vuesax-message.svg',
};
const navLabels: Record<(typeof navSections)[number], string> = {
  top: 'Home',
  about: 'About',
  work: 'Work',
  lab: 'Lab',
  contact: 'Contact',
};

const collaborators = [
  { name: 'Client 01', mark: '01', avatar: 'https://i.pravatar.cc/96?img=12', type: 'Product design', detail: 'A future case study about the product decisions and interface work.', shots: ['Product', 'Flow', 'System'] },
  { name: 'Client 02', mark: '02', avatar: 'https://i.pravatar.cc/96?img=32', type: 'UX direction', detail: 'A future case study about making a complex flow easier to use.', shots: ['Home', 'Journey', 'Detail'] },
  { name: 'Client 03', mark: '03', avatar: 'https://i.pravatar.cc/96?img=47', type: 'Frontend build', detail: 'A future case study about turning a prototype into a working experience.', shots: ['Landing', 'States', 'Build'] },
  { name: 'Client 04', mark: '04', avatar: 'https://i.pravatar.cc/96?img=5', type: 'Interface system', detail: 'A future case study about creating a flexible visual language.', shots: ['Type', 'Colour', 'Components'] },
];

function Icon({ src, size = 24, className = '' }: { src: string; size?: number; className?: string }) {
  return <img className={`icon${className ? ` ${className}` : ''}`} src={src} alt="" width={size} height={size} />;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card${project.tone ? ` project-card--${project.tone}` : ''}`}>
      {project.coverImage ? <img src={project.coverImage} alt={project.coverAlt || ''} loading="lazy" /> : <div className="project-cover" aria-hidden="true"><span>{project.title}</span></div>}
      <div className="project-details">
        <h3>{project.title}</h3>
        <span className="project-category">{project.category}</span>
        {project.description && <p>{project.description}</p>}
        {project.url && (
          <a className="icon-link" href={project.url} aria-label={`View ${project.title}`}>
            View project <Icon src="/assets/icons/vuesax-export.svg" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<(typeof navSections)[number]>('top');
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('all');
  const [clock, setClock] = useState('');
  const [heroReady, setHeroReady] = useState(false);
  const [focusedCollaborator, setFocusedCollaborator] = useState<number | null>(null);
  const activeSectionLock = useRef<(typeof navSections)[number] | null>(null);
  const activeSectionUnlockTimer = useRef<number | null>(null);
  const collaboratorsRef = useRef<HTMLElement>(null);
  const collaboratorCardRef = useRef<HTMLElement>(null);
  const collaboratorMarkRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const navLinksRef = useRef<HTMLDivElement>(null);
  const navItemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [activePill, setActivePill] = useState({ left: 0, width: 0 });
  const [popoverPosition, setPopoverPosition] = useState({ left: 0, arrow: 84 });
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

  useLayoutEffect(() => {
    const updateActivePill = () => {
      const navLinks = navLinksRef.current;
      const activeItem = navItemRefs.current[navSections.indexOf(activeSection)];
      if (!navLinks || !activeItem) return;
      const navRect = navLinks.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();
      setActivePill({ left: itemRect.left - navRect.left, width: itemRect.width });
    };

    updateActivePill();
    window.addEventListener('resize', updateActivePill);
    return () => window.removeEventListener('resize', updateActivePill);
  }, [activeSection]);

  useEffect(() => {
    const updateActiveSection = () => {
      if (activeSectionLock.current) return;
      if (window.scrollY < 80) {
        setActiveSection('top');
        return;
      }
      const threshold = window.scrollY + window.innerHeight * 0.35;
      let current: (typeof navSections)[number] = 'top';
      navSections.slice(1).forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= threshold) current = id;
      });
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      if (activeSectionUnlockTimer.current) window.clearTimeout(activeSectionUnlockTimer.current);
    };
  }, []);

  useEffect(() => {
    let firstFrame = 0;
    let secondFrame = 0;
    let fallback = 0;
    let startTimer = 0;

    const liftHero = () => {
      startTimer = window.setTimeout(() => {
        firstFrame = window.requestAnimationFrame(() => {
          secondFrame = window.requestAnimationFrame(() => setHeroReady(true));
        });
      }, 60);
      fallback = window.setTimeout(() => setHeroReady(true), 2560);
    };

    if (document.readyState === 'complete') liftHero();
    else window.addEventListener('load', liftHero, { once: true });

    return () => {
      window.removeEventListener('load', liftHero);
      window.clearTimeout(startTimer);
      window.clearTimeout(fallback);
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, []);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>('.skip-link, main, footer').forEach((region) => {
      region.inert = menuOpen;
    });
    return () => document.querySelectorAll<HTMLElement>('.skip-link, main, footer').forEach((region) => { region.inert = false; });
  }, [menuOpen]);

  useLayoutEffect(() => {
    if (focusedCollaborator === null) return;
    const frame = window.requestAnimationFrame(() => {
      const section = collaboratorsRef.current;
      const card = collaboratorCardRef.current;
      const mark = collaboratorMarkRefs.current[focusedCollaborator];
      if (!section || !card || !mark) return;
      const sectionRect = section.getBoundingClientRect();
      const markRect = mark.getBoundingClientRect();
      const cardWidth = card.getBoundingClientRect().width;
      const markCenter = markRect.left + markRect.width / 2 - sectionRect.left;
      const left = Math.max(0, Math.min(sectionRect.width - cardWidth, markCenter - cardWidth / 2));
      setPopoverPosition({ left, arrow: markCenter - left });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [focusedCollaborator]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function selectNavSection(id: (typeof navSections)[number]) {
    setActiveSection(id);
    activeSectionLock.current = id;
    if (activeSectionUnlockTimer.current) window.clearTimeout(activeSectionUnlockTimer.current);
    activeSectionUnlockTimer.current = window.setTimeout(() => {
      activeSectionLock.current = null;
    }, 900);
  }

  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <header className="site-header narrow">
        <nav className={`site-nav${menuOpen ? ' is-menu-open' : ''}`} aria-label="Main navigation">
          <details className="mobile-menu" open={menuOpen} onToggle={(event) => setMenuOpen(event.currentTarget.open)}>
            <summary className="nav-toggle" aria-label="Navigation menu">
              <Icon src={menuOpen ? '/assets/icons/close.svg' : '/assets/icons/vuesax-menu.svg'} size={18} className="nav-menu-icon" />
            </summary>
            <div className="mobile-links">
              {navSections.map((id) => (
                <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'page' : undefined} onClick={() => { selectNavSection(id); closeMenu(); }}><Icon src={navIcons[id]} size={12} className="nav-icon" />{navLabels[id]}</a>
              ))}
            </div>
          </details>
          <div ref={navLinksRef} className="nav-links">
            <span className="nav-active-pill" aria-hidden="true" style={{ left: `${activePill.left}px`, width: `${activePill.width}px` }} />
            {navSections.map((id, index) => <a key={id} ref={(element) => { navItemRefs.current[index] = element; }} href={`#${id}`} aria-current={activeSection === id ? 'page' : undefined} onClick={() => selectNavSection(id)}><Icon src={navIcons[id]} size={12} className="nav-icon" />{navLabels[id]}</a>)}
          </div>
          <div className="header-socials" role="group" aria-label="Social profiles">
            {site.socials.map((social) => social.url ? <a key={social.label} href={social.url} aria-label={social.label}><img src={social.icon} alt="" width="16" height="16" /></a> : <span key={social.label} aria-hidden="true"><img src={social.icon} alt="" width="16" height="16" /></span>)}
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="intro narrow" id="about" aria-labelledby="intro-title">
          <div className={`intro-meta${heroReady ? ' is-lit' : ''}`} data-rise>
            <div className="identity"><span className="monogram" aria-hidden="true">EE</span><span>Ekemini Ekwere</span></div>
            <div className="contact-meta"><time>{clock}</time></div>
          </div>
          <h1 id="intro-title" className={`lead${heroReady ? ' is-lit' : ''}`} data-rise>I design interfaces and build them for the web. I like working through an idea from the first sketch to a prototype you can click, test, and use.</h1>
          <p className={`intro-support${heroReady ? ' is-lit' : ''}`} data-rise>My focus is product design and frontend development. I’m building a collection of case studies and small experiments that show what goes into the work.</p>
          <div className={`intro-action${heroReady ? ' is-lit' : ''}`} data-rise><a className="button" href="#contact">Get in touch <span className="green-dot" aria-hidden="true" /></a></div>
          <section
            ref={collaboratorsRef}
            className={`collaborators${focusedCollaborator !== null ? ' has-focus' : ''}${heroReady ? ' is-lit' : ''}`}
            data-rise
            aria-labelledby="collaborators-title"
            onPointerLeave={(event) => { if (event.pointerType === 'mouse') setFocusedCollaborator(null); }}
          >
            {focusedCollaborator !== null && <div className="collaborator-backdrop" aria-hidden="true" />}
            <h2 id="collaborators-title">Worked with</h2>
            <div className="collaborator-stack">
              {collaborators.map((collaborator, index) => (
                <button
                  key={collaborator.name}
                  type="button"
                  className={`collaborator-mark${focusedCollaborator === index ? ' is-focused' : ''}`}
                  ref={(element) => { collaboratorMarkRefs.current[index] = element; }}
                  aria-label={`Show details for ${collaborator.name}`}
                  aria-pressed={focusedCollaborator === index}
                  onPointerDown={() => setFocusedCollaborator(index)}
                  onMouseEnter={() => setFocusedCollaborator(index)}
                  onFocus={() => setFocusedCollaborator(index)}
                  onClick={() => setFocusedCollaborator((current) => current === index ? null : index)}
                >
                  <img src={collaborator.avatar} alt="" width="40" height="40" />
                </button>
              ))}
            </div>
            {focusedCollaborator !== null && (
              <article
                ref={collaboratorCardRef}
                className="collaborator-card"
                aria-live="polite"
                style={{ left: `${popoverPosition.left}px`, '--arrow-x': `${popoverPosition.arrow}px` } as CSSProperties}
              >
                <div className="collaborator-shots" aria-hidden="true">
                  {collaborators[focusedCollaborator].shots.map((shot, index) => (
                    <div className={`collaborator-shot shot-${index + 1}`} key={shot}><span>{shot}</span></div>
                  ))}
                </div>
                <div className="collaborator-meta">
                  <img className="collaborator-logo" src={collaborators[focusedCollaborator].avatar} alt="" width="28" height="28" />
                  <span><strong>{collaborators[focusedCollaborator].name}</strong><small>{collaborators[focusedCollaborator].type}</small></span>
                </div>
                <p>{collaborators[focusedCollaborator].detail}</p>
              </article>
            )}
          </section>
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

      <footer className="contact wide" id="contact" aria-labelledby="contact-title"><div className="contact-copy"><h2 id="contact-title">Let’s build something<br />people want.</h2><p>Have an idea in mind? Let’s make it real.</p></div><div className="footer-details"><p>© {new Date().getFullYear()} Ekemini Ekwere</p></div><time className="footer-clock">{clock}</time></footer>
    </>
  );
}
