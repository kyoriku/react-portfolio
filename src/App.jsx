import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, FileText, Send, CheckCircle, XCircle, Sun, Moon } from 'lucide-react';

const projectsData = [
  {
    title: 'Stellar Blade Guide',
    image: '/images/stellarbladeguide.webp',
    deployedLink: 'https://stellarbladeguide.com',
    githubLink: 'https://github.com/kyoriku/stellar-blade-guide',
    keyTechnologies: ['TypeScript', 'React', 'FastAPI', 'PostgreSQL'],
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'React Router', 'Python', 'FastAPI', 'Uvicorn', 'Pydantic', 'slowapi', 'httpx', 'Argon2', 'OAuth2', 'Pillow', 'boto3', 'SQLAlchemy', 'asyncpg', 'PostgreSQL', 'Redis', 'Vitest', 'Playwright', 'pytest', 'uv', 'ESLint', 'Docker', 'Railway', 'Cloudflare', 'Cloudflare R2', 'GitHub Actions', 'OpenAI', 'Resend', 'Cloudinary'],
    shortDescription: 'Stellar Blade game guide: 1,086 collectibles, 95 walkthrough pages, 2,800+ screenshots, Postgres search, edge-cached API.',
    description: `An unofficial guide to Stellar Blade: 1,086 collectibles across 21 types, 95 walkthrough pages (main story, side quests, Bulletin Board requests, the NieR and NIKKE DLC, and fishing) and 2,800+ original PS5 screenshots, with written directions and a screenshot for every collectible. It drew 19,790 visits in the 30 days to December 13, 2026, and Google web search sent it 12,341 clicks from about 567,000 impressions in the three months to the same date, two-thirds of them on mobile. Its top eight queries average positions 2.4 to 6.0. Search covers collectibles, walkthrough sections, levels and type pages and tolerates typos, collectibles filter by game cycle (NG, NG+, NG++, DLC), and progress tracking works without an account and merges into one on sign-in.

Live since November 2025 on a FastAPI and PostgreSQL stack that replaced a MERN build once the data proved relational. It runs as one Docker service on Railway’s $5 Hobby plan behind Cloudflare Pro, with FastAPI serving both the API and the built React app, and Railway-hosted PostgreSQL and Redis that take no public connections. Content is versioned as JSON in its own repository and reaches production through a content pipeline that commits each content type in one transaction and purges the edge URLs that changed, so unchanged API responses stay cached at Cloudflare’s edge for up to 30 days. Tested by 2,914 pytest, 637 Vitest and 1,218 Playwright end-to-end tests.`,
    highlights: [
      'Content pipeline from versioned JSON: each content type commits in one transaction, and change detection narrows the Cloudflare purge to the API URLs that changed, a median 12 of about 130 across 34 narrowed purges',
      'Every purge is recorded before COMMIT and stays owed until one succeeds; any doubt widens it to every API URL, and Redis must answer before COMMIT and is cleared after it',
      'Images are pre-generated WebP on Cloudflare R2, five sizes each (seven for the home hero), with srcSet matched to the layout at each breakpoint; a changed image gets a new key, so content deploys never purge the image cache, and deletes pass a two-stage gate',
      'Typo-tolerant search over collectibles, walkthrough sections, levels and type pages: one ranked PostgreSQL query over stored, weighted tsvector columns and pg_trgm, plus an edit-distance fallback, checked against a 4,804-query baseline',
      'Google and Discord OAuth bind a single-use state to an HttpOnly cookie and a 10-minute Redis record against login CSRF, and link accounts only on a provider-verified email, never into an account with a password',
      'The origin requires a secret header only Cloudflare adds, and the app checks it in constant time; PostgreSQL and Redis take no public connections, and content deploys reach them over SSH tunnels',
      'Workers stay responsive under hostile URLs and Redis stalls: the bot filter’s path check is linear-time, capped at 512 characters and held by a subprocess-timeout test, and Redis connects and reads time out after 2 seconds, falling back to memory for rate limits and to PostgreSQL for cache reads',
      'User-submitted avatar URLs are fetched once (https only, every redirect hop checked against private, loopback and metadata ranges, a 10 MB cap enforced mid-stream), so OpenAI moderates the exact bytes uploaded',
      'FastAPI splices per-route titles, descriptions and Open Graph tags into the built React shell, from one JSON file the client also imports and from database rows for walkthroughs, so link previews and non-JS crawlers get real heads without SSR',
    ],
  },
  {
    title: 'Expedition 33dle',
    image: '/images/expedition33dle.webp',
    deployedLink: 'https://expedition33dle.com',
    githubLink: 'https://github.com/kyoriku/expedition-33dle',
    keyTechnologies: ['TypeScript', 'React', 'FastAPI', 'PostgreSQL'],
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'React Router', 'Python', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'asyncpg', 'Alembic', 'PostgreSQL', 'Vitest', 'Testing Library', 'pytest', 'uv', 'Docker', 'Railway', 'Cloudflare', 'GitHub Actions', 'Sentry'],
    shortDescription: 'Daily guessing game for Clair Obscur: Expedition 33. Four modes, 400-entry roster, server-side answers, CI-gated deploys.',
    description: `Daily guessing game for Clair Obscur: Expedition 33, live at expedition33dle.com since August 2026. Four modes (Classic, Pictos, Weapons, Bosses) compare each guess against a hidden daily answer across six to eight typed attributes with match, partial, and directional feedback, over a hand-curated 400-entry roster. The answer never leaves the server before the game ends: each day’s puzzle is a pure function of the date, the roster, and a frozen seed, the daily endpoint carries no answer field, and the reveal endpoint requires server-validated proof of a win or a spent guess cap, so the answer cannot be pulled from the network tab.

Runs as a single non-root Docker service on Railway behind Cloudflare, with deploys gated on 282 tests and a healthcheck cutover; predeploy applies Alembic migrations and a count-and-prune-guarded seed. A scheduling fingerprint asserted at import makes any change that would reshuffle past answers fail the healthcheck, holding the previous release live. Operations are part of the project: deploy failures and a stale-connection incident diagnosed from production logs, WAF and rate-limit rules written from observed scanner traffic, about 48% of requests blocked or challenged at the edge in the 30 days to December 13, 2026, pure-ASGI security headers, injection-escaped access logging with real client IPs, and a deploy runbook with a false-signals triage table.`,
    highlights: [
      'Daily answers derived server-side as a pure function of date, roster, and seed; never sent to the client until a server-validated win or loss',
      'Import-time scheduling fingerprint guard: a deploy that would reshuffle past answers fails the healthcheck and the previous release stays live',
      'Cloudflare WAF and rate-limit rules written from observed scanner traffic; about 48% of requests blocked or challenged at the edge in the 30 days to December 13, 2026',
      'Four modes on one generic typed rendering core; a grid column referencing a missing feedback field fails compilation',
      'UI tests query only by ARIA role and accessible name (133 role queries, zero test ids); Lighthouse desktop: Accessibility 100, Performance 96, Best Practices 100, SEO 100',
      'CI-gated deploys: 282 tests block the release; predeploy runs Alembic migrations and a count-and-prune-guarded seed',
      'Pure-ASGI middleware for security headers and injection-escaped access logging with real client IPs via CF-Connecting-IP',
      'Production failures diagnosed from logs and fixed at the root: four deploy-pipeline failures and a stale pooled database connection, each named in its commit message',
      'Deploy runbook with a false-signals table: six production symptoms, each with the actual cause and an authoritative verification command',
    ],
  },
  {
    title: 'StackNova',
    image: '/images/stacknova-2.webp',
    deployedLink: 'https://stacknova.ca',
    githubLink: 'https://github.com/kyoriku/stack-nova',
    keyTechnologies: ['JavaScript', 'React', 'Node.js', 'PostgreSQL'],
    technologies: ['JavaScript', 'React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'React Router', 'react-markdown', 'Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'Redis', 'express-session', 'Passport', 'OAuth2', 'bcrypt', 'express-rate-limit', 'Helmet', 'sanitize-html', 'k6', 'Railway'],
    shortDescription: 'Developer Q&A platform. Markdown posts, Google sign-in, Redis sessions and caching, load-tested with k6.',
    description: `Developer Q&A platform where people post questions and answers in Markdown with syntax-highlighted code, comment, search by title, content, author or date, and see each other’s activity on profile pages. Live at stacknova.ca since April 2025.

Built on Express and PostgreSQL with Redis for sessions, response caching and rate limiting. Sign-in is email and password (bcrypt) or Google OAuth, with sessions in HTTP-only, SameSite=Strict cookies regenerated at every login. A k6 load test at 30 concurrent users exposed slug collisions between simultaneous posts, and retries on the unique constraint took post creation from 92% to 100% success. In December 2026 the production database moved from MySQL to PostgreSQL to cut hosting costs, copied in one transaction and verified row by row against the source.`,
    highlights: [
      'k6 load test (30 virtual users, 7,492 requests) traced 8% of post-creation failures to slug collisions; unique-constraint retries took success from 92% to 100%',
      'MySQL to PostgreSQL migration of the live database, with pre-checks for case collisions and orphaned rows, one transaction, and every row and timestamp verified',
      'Sessions in Redis behind HTTP-only, SameSite=Strict cookies, regenerated at every login, with Google OAuth and bcrypt password sign-in',
      'Rate limits in Redis keyed to each client’s real IP behind Railway’s CDN, failing open when Redis is down',
      'Server-side Markdown sanitizing that escapes HTML outside code, quotes and links',
      'Link previews and crawlers get per-page titles and Open Graph tags injected by Express into the React shell, with real 404s for unknown posts',
      'Light and dark themes, lazy-loaded routes, draft autosave, and a loading skeleton matched to real rows so the feed never shifts',
    ],
  },
  {
    title: 'Invoice Automation',
    image: '/images/invoice-automation.webp',
    deployedLink: '',
    githubLink: 'https://github.com/kyoriku/invoice-automation',
    keyTechnologies: ['Python', 'IMAP/SMTP', 'Google Sheets API', 'OAuth2'],
    technologies: ['Python', 'IMAP', 'SMTP', 'Google Sheets API', 'Google Drive API', 'OAuth2', 'python-dotenv', 'Requests', 'JSON'],
    shortDescription: 'Python CLI that turns schedule emails into bi-weekly invoices. Over 80% less invoicing time, 40 invoices.',
    description: `Python CLI that turns my weekly Homebase schedule emails into bi-weekly contractor invoices, replacing a manual process of copying shifts, calculating hours and HST, filling a spreadsheet, exporting it and emailing it. I’ve used it for every invoice since June 2025: 40 so far, across 18 months of pay periods including holidays, and it cut the time each one takes by over 80%.

It reads unread schedule emails over IMAP, oldest first, parses shifts from the email’s visible text so plain-text, older HTML and Homebase’s 2026 redesign all work, and files each shift into its pay period. Once both weeks are in and the last shift has ended, it shows the shifts for review and editing, copies a Google Sheets template through the Drive API, fills it in one batch update, exports PDF and Excel, and emails both over SMTP after confirmation. Because it holds my billing history, data safety comes first: atomic writes, a hard stop on any unreadable data file, cent-exact Decimal totals, and emails marked read only after their shifts are saved. Covered by 19 tests against fake IMAP, Drive and Sheets clients.`,
    highlights: [
      'In real use: 40 bi-weekly invoices since June 2025, including holidays, with invoicing time cut by over 80%',
      'Atomic JSON writes (temp file, fsync, replace), and an unreadable data file stops the script instead of being overwritten',
      'Cent-exact Decimal totals with half-up rounding, shared by the invoice, review screen and tax summary; unreadable times block the invoice instead of billing a default',
      'Emails fetched without marking them read and marked read only once their shifts are saved; each week counts once, by its Monday, so re-sent schedules are safe',
      'Parser reads the email’s visible text rather than its markup, so plain-text, legacy HTML and the 2026 redesign share one path',
      'Shift review and editing before every invoice, with confirmation before anything is emailed',
      'Google Sheets template copied via the Drive API, filled in one batchUpdate, exported to PDF and Excel',
      '19 tests with fake IMAP, Drive and Sheets clients and a pinned clock; real data files are never touched',
    ],
  },
];

const workExperienceData = [
  {
    title: 'Systems Technician',
    subtitle: 'Hardware-Software Integration',
    company: 'Instacart (Caper AI)',
    location: 'Burlington, ON',
    period: 'June 2025 – Present',
    summary: "Bridge between the warehouse and the software teams for Instacart’s Caper smart carts, which run Android tablets and NVIDIA Jetson AI boxes: provisioning and replacing carts for stores, diagnosing failures across Android, Linux and the network, building tools for warehouse operations, and testing internal tooling on live carts before release.",
    responsibilities: [
      "Built Python and Bash tooling that decommissions the NVIDIA Jetson AI boxes over Wi-Fi through ADB and SSH: it wipes 100 at once in about 20 minutes instead of 12 hours by USB, reads back every byte to confirm it’s blank, and prints a certificate per unit. Runs survive a dropped connection, and any box that doesn’t read back blank is labelled for a USB reflash.",
      "Built a Python tool that has run 300+ smart carts through an internal CLI reset pipeline in parallel, resumable batches of up to 100 instead of one half-hour run at a time, catching barcode scan mix-ups and serial/IP mismatches before a run starts.",
      "Root-caused refurbished-cart failures in that pipeline, from a missing device agent behind 65% of them to a Kubernetes deployment the pipeline deleted but never restored. As fixes shipped, completion rose from 40% to over 90%.",
      "Tested 20+ release candidates of the pipeline on 175+ live carts with its developers, reporting defects with JSON logs and repro steps that led to 10+ fixes, each verified on hardware. Broke the results down by cart type; the software team accepted the summary as the evidence to move all outbound carts to the pipeline.",
      "As the only on-site technical resource since February 2026, owned 200+ field device replacements across 75+ stores end to end, stopping units marked complete from shipping while still mid-update or stuck syncing.",
      "Traced a SEV2 incident within the hour: 26 carts in a store order failed sensor setup at outbound QC. Tied it to two production changes, found the recovery after the rollback, and kept the rest flagged until each was fixed.",
      "Proposed provisioning in batches of 5 after a 45-cart run was still going 4 hours in; the next store’s 30 carts provisioned with zero failures while engineering fixed the timeout.",
      "Ran a 24-battery trial of a new battery tester for about 980 batteries, found 3 false passes against known-good control carts, and recommended fixing the tool before scaling.",
      "Wrote 10+ how-to guides, repair guides and knowledge base articles, and trained the first backup technician on the tools and the calibration procedure."
    ],
    technologies: ['Python', 'Bash', 'ADB', 'SSH', 'Docker', 'Kubernetes', 'Android', 'Linux', 'NVIDIA Jetson'],
  }
];

const skillsData = {
  languages: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS', 'SQL'],
  frameworks: ['React', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'Node.js', 'Express'],
  databases: ['PostgreSQL', 'Redis'],
  tools: ['Git', 'Docker', 'Kubernetes', 'Cloudflare', 'Sentry', 'Linux', 'pytest', 'Vitest']
};

const educationData = [
  { name: 'Full Stack Web Development', issuer: 'University of Toronto', date: 'March 2024', id: 'edu1' }
];

const certificatesData = [
  { name: 'Google Project Management', issuer: 'Coursera', date: 'September 2024', link: 'https://www.coursera.org/account/accomplishments/specialization/certificate/GP5HV3DQZC3L', id: 'cert2' }
];

const scrollToSection = (sectionId) => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(sectionId)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
};

const externalLinkProps = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

const encode = (data) => Object.keys(data).map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key])).join("&");

const RESUME_URL = '/documents/Austin_Graham_Resume.pdf';

const socialLinks = [
  { href: 'https://github.com/kyoriku', label: 'GitHub' },
  { href: 'https://linkedin.com/in/austinmrgraham', label: 'LinkedIn' },
  { href: 'https://instagram.com/kyoriku.exe', label: 'Instagram' },
  { href: 'mailto:hello@austingraham.ca', label: 'Email' }
];

const container = 'max-w-6xl mx-auto px-5 md:px-8';
const labelGrid = 'lg:grid lg:grid-cols-[11rem_1fr] lg:gap-x-10';

const primaryButton = 'inline-flex items-center justify-center gap-2 px-6 py-3 bg-ink text-page text-sm font-semibold hover:bg-ink-soft transition-colors duration-150 cursor-pointer';
const secondaryButton = 'inline-flex items-center justify-center gap-2 px-6 py-3 border border-ink text-ink text-sm font-semibold hover:bg-ink hover:text-page transition-colors duration-150 cursor-pointer';
const underline = 'underline decoration-rule-strong decoration-1 underline-offset-[5px] hover:decoration-ink transition-colors duration-150';

const TextLink = ({ href, children, className = '' }) => (
  <a href={href} {...externalLinkProps(href)} className={`inline-flex items-center gap-1 min-h-11 text-sm font-medium text-ink ${underline} ${className}`}>
    {children}
    {href.startsWith('http') && <ArrowUpRight size={14} aria-hidden="true" className="text-ink-muted" />}
  </a>
);

const Section = ({ id, title, note, children }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-16">
    <div className={container}>
      <div className={`border-t border-ink pt-5 pb-20 md:pb-28 ${labelGrid}`}>
        <div className="mb-10 lg:mb-0">
          <h2 id={`${id}-heading`} className="text-base font-semibold text-ink">{title}</h2>
          {note && <p className="text-sm text-ink-muted">{note}</p>}
        </div>
        <div className="min-w-0 lg:pt-1">{children}</div>
      </div>
    </div>
  </section>
);

const THEME_COLORS = { light: '#ffffff', dark: '#0f0f0f' };
const systemPrefersDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

// Keep the browser UI color in step with an explicit choice, or with the system when there is none
const syncThemeColor = () => {
  const override = document.documentElement.dataset.theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    const scheme = override || (meta.media.includes('dark') ? 'dark' : 'light');
    meta.content = THEME_COLORS[scheme];
  });
};

const ThemeToggle = ({ className = '' }) => {
  const [isDark, setIsDark] = useState(() => {
    const override = document.documentElement.dataset.theme;
    return override ? override === 'dark' : systemPrefersDark();
  });

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (!document.documentElement.dataset.theme) setIsDark(query.matches);
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  const toggle = () => {
    const next = !isDark;
    const root = document.documentElement;
    // Picking what the system already uses clears the override, so the site follows the system again
    if (next === systemPrefersDark()) {
      delete root.dataset.theme;
      try { localStorage.removeItem('theme'); } catch { /* storage unavailable */ }
    } else {
      root.dataset.theme = next ? 'dark' : 'light';
      try { localStorage.setItem('theme', root.dataset.theme); } catch { /* storage unavailable */ }
    }
    syncThemeColor();
    setIsDark(next);
  };

  return (
    <button onClick={toggle} aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'} className={`flex items-center justify-center w-11 h-11 text-ink-muted hover:text-ink transition-colors duration-150 cursor-pointer ${className}`}>
      {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
};

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['about', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 150;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    const handlePointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setIsMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isMenuOpen]);

  const navItems = [
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  const solid = isScrolled || isMenuOpen;

  return (
    <nav ref={navRef} aria-label="Main" className={`print:hidden fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-150 ${solid ? 'bg-page/95 backdrop-blur-md border-rule' : 'bg-transparent border-transparent'}`}>
      <div className={container}>
        <div className="flex items-center justify-between h-16">
          <button onClick={() => scrollToSection('about')} className="min-h-11 font-semibold text-ink cursor-pointer">
            Austin Graham
          </button>

          <div className="hidden md:flex items-center gap-1 text-sm font-medium">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <button key={item.id} onClick={() => scrollToSection(item.id)} aria-current={active ? 'true' : undefined} className={`px-3 py-2 transition-colors duration-150 cursor-pointer ${active ? 'text-ink underline decoration-2 underline-offset-[6px]' : 'text-ink-muted hover:text-ink'}`}>
                  {item.label}
                </button>
              );
            })}
            <ThemeToggle className="ml-1" />
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="ml-2 px-4 py-2 bg-ink text-page hover:bg-ink-soft transition-colors duration-150">
              Resume
            </a>
          </div>

          <div className="md:hidden flex items-center -mr-2">
            <ThemeToggle />
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMenuOpen} aria-controls="mobile-menu" className="flex items-center justify-center w-11 h-11 text-ink">
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-rule bg-page motion-safe:animate-fade-in">
          <div className="px-5 py-2 text-lg font-medium">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => { scrollToSection(item.id); setIsMenuOpen(false); }} aria-current={activeSection === item.id ? 'true' : undefined} className={`block w-full py-3 border-b border-rule text-left ${activeSection === item.id ? 'text-ink underline decoration-2 underline-offset-[6px]' : 'text-ink'}`}>
                {item.label}
              </button>
            ))}
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="block py-3 text-ink">
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const HeroSection = () => {
  return (
    <section id="about" className="pt-32 pb-16 md:pt-40 md:pb-24 print:pt-0">
      <div className={`${container} ${labelGrid}`}>
        <div className="mb-6 lg:mb-0 lg:pt-4 text-sm text-ink-muted">
          <p className="font-medium text-ink">Software developer</p>
          <p>Toronto, Canada</p>
        </div>

        <div className="lg:grid lg:grid-cols-[1fr_22rem] lg:gap-12 lg:items-start">
          <div>
            <h1 className="text-[3.75rem] leading-[0.92] md:text-[5.5rem] lg:text-[5.25rem] font-bold tracking-[-0.04em] text-ink">
              Austin Graham
            </h1>

            <div className="mt-10 space-y-8">
              <p className="max-w-[34ch] text-xl md:text-2xl leading-snug text-ink-soft">
                Software developer building secure, performant web applications with React, TypeScript, Python, and PostgreSQL.
              </p>

              <div className="flex flex-wrap gap-3 print:hidden">
                <button onClick={() => scrollToSection('projects')} className={primaryButton}>
                  View projects
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                  <FileText size={16} aria-hidden="true" />
                  Resume
                </a>
              </div>

              <ul className="flex flex-wrap gap-x-6">
                {socialLinks.map((social) => (
                  <li key={social.label}><TextLink href={social.href}>{social.label}</TextLink></li>
                ))}
              </ul>
            </div>
          </div>

          <img src="/images/austin.webp" alt="Austin Graham" width={700} height={700} className="hidden lg:block w-full aspect-[4/5] object-cover" loading="eager" />
        </div>
      </div>
    </section>
  );
};

const Status = ({ live }) => (
  live ? (
    <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted"><span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />Live</span>
  ) : (
    <span className="text-sm text-ink-muted">CLI tool</span>
  )
);

const ProjectCard = ({ project, featured, onOpen }) => (
  <article className={`group break-inside-avoid ${featured ? 'lg:grid lg:grid-cols-[3fr_2fr] lg:gap-10 lg:items-start' : 'flex flex-col'}`}>
    <button onClick={onOpen} tabIndex={-1} aria-hidden="true" className="print:hidden block aspect-video overflow-hidden bg-ink outline outline-1 -outline-offset-1 outline-frame cursor-pointer">
      <img src={project.image} alt="" width={1280} height={720} loading="lazy" className="w-full h-full object-cover object-top motion-safe:transition-opacity motion-safe:duration-150 group-hover:opacity-90" />
    </button>

    <div className={`flex flex-col gap-4 mt-5 ${featured ? 'lg:mt-0' : 'flex-1'}`}>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-ink">
          <button onClick={onOpen} className={`text-left cursor-pointer underline decoration-transparent decoration-2 underline-offset-[6px] hover:decoration-ink transition-colors duration-150`}>
            {project.title}
          </button>
        </h3>
        <Status live={!!project.deployedLink} />
      </div>

      <p className="max-w-[60ch] text-ink-soft leading-relaxed">
        {project.shortDescription}
      </p>

      <p className="text-sm text-ink-muted">{project.keyTechnologies.join(', ')}</p>

      <div className="flex flex-wrap items-center gap-x-6 mt-auto">
        <button onClick={onOpen} className="print:hidden inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-ink cursor-pointer">
          Details
          <span className="sr-only">about {project.title}</span>
          <ArrowRight size={14} aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5" />
        </button>
        {project.deployedLink && (
          <TextLink href={project.deployedLink}>
            Live site<span className="sr-only">: {project.title}</span>
          </TextLink>
        )}
        {project.githubLink && (
          <TextLink href={project.githubLink}>
            Source<span className="sr-only">: {project.title}</span>
          </TextLink>
        )}
      </div>
    </div>
  </article>
);

const DialogSection = ({ title, children }) => (
  <section className="md:grid md:grid-cols-[9rem_1fr] md:gap-x-6 pt-5 border-t border-rule">
    <h4 className="mb-3 md:mb-0 text-sm font-semibold text-ink">{title}</h4>
    <div className="min-w-0">{children}</div>
  </section>
);

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);

  const openProject = (project, e) => {
    triggerRef.current = e.currentTarget.getAttribute('aria-hidden') ? e.currentTarget.closest('article')?.querySelector('h3 button') : e.currentTarget;
    setSelectedProject(project);
  };

  const closeProject = () => setSelectedProject(null);

  useEffect(() => {
    if (!selectedProject) return;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll('a[href], button:not([disabled])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [selectedProject]);

  return (
    <>
      <Section id="projects" title="Projects">
        <div className="space-y-20">
          {projectsData.slice(0, 2).map((project) => (
            <ProjectCard key={project.title} project={project} featured onOpen={(e) => openProject(project, e)} />
          ))}
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-20">
            {projectsData.slice(2).map((project) => (
              <ProjectCard key={project.title} project={project} onOpen={(e) => openProject(project, e)} />
            ))}
          </div>
        </div>
      </Section>

      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center md:p-6 bg-overlay" onClick={closeProject}>
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="relative w-full h-full md:h-auto md:max-h-[90vh] md:max-w-4xl overflow-y-auto bg-page motion-safe:animate-dialog-in" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 md:px-8 py-3 bg-page/95 backdrop-blur border-b border-rule">
              <h3 id="project-dialog-title" className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-ink">{selectedProject.title}</h3>
              <button ref={closeButtonRef} onClick={closeProject} aria-label="Close project details" className="flex-shrink-0 flex items-center justify-center w-11 h-11 -mr-2 text-ink hover:bg-rule transition-colors duration-150 cursor-pointer">
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 md:px-8 py-6 md:py-8 space-y-8">
              <img src={selectedProject.image} alt={`${selectedProject.title} screenshot`} width={1280} height={720} className="w-full h-auto outline outline-1 -outline-offset-1 outline-frame" />

              {selectedProject.why && (
                <DialogSection title="Why">
                  <p className="max-w-[62ch] text-ink-soft leading-relaxed">{selectedProject.why}</p>
                </DialogSection>
              )}

              <DialogSection title="Overview">
                <div className="max-w-[62ch] space-y-4 text-ink-soft leading-relaxed">
                  {selectedProject.description.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </DialogSection>

              {selectedProject.keyDecision && (
                <DialogSection title="Key decision">
                  <p className="max-w-[62ch] text-ink-soft leading-relaxed">{selectedProject.keyDecision}</p>
                </DialogSection>
              )}

              {selectedProject.highlights && (
                <DialogSection title="Engineering">
                  <ol className="max-w-[62ch] list-decimal pl-6 space-y-3 text-ink-soft leading-relaxed marker:text-sm marker:text-ink-muted marker:tabular-nums">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i} className="pl-1">{h}</li>
                    ))}
                  </ol>
                </DialogSection>
              )}

              {selectedProject.outcome && (
                <DialogSection title="Outcome">
                  <p className="max-w-[62ch] text-ink-soft leading-relaxed">{selectedProject.outcome}</p>
                </DialogSection>
              )}

              <DialogSection title="Stack">
                <p className="max-w-[62ch] text-ink-soft leading-relaxed">{selectedProject.technologies.join(', ')}</p>
              </DialogSection>

              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-rule">
                {selectedProject.deployedLink ? (
                  <a href={selectedProject.deployedLink} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                    Live site
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center text-sm text-ink-muted">CLI tool, no live site</span>
                )}
                {selectedProject.githubLink && (
                  <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                    Source code
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const ReferenceRow = ({ label, children }) => (
  <div className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-1 py-4 border-t border-rule">
    <dt className="text-sm font-medium text-ink-muted">{label}</dt>
    <dd className="min-w-0">{children}</dd>
  </div>
);

const ExperienceSection = () => {
  const skillCategories = [
    { title: 'Languages', data: skillsData.languages },
    { title: 'Frameworks', data: skillsData.frameworks },
    { title: 'Data', data: skillsData.databases },
    { title: 'Tools', data: skillsData.tools }
  ];

  return (
    <Section id="experience" title="Experience">
      <div className="space-y-20">
        {workExperienceData.map((job) => (
          <article key={job.company + job.period} className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-6 gap-y-2">
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-ink">{job.title}</h3>
                <p className="mt-1 text-ink-soft">{job.company}, {job.location}</p>
                {job.subtitle && <p className="text-sm text-ink-muted">{job.subtitle}</p>}
              </div>
              <p className="text-sm text-ink-muted tabular-nums whitespace-nowrap">{job.period}</p>
            </div>
            {job.summary && (
              <p className="max-w-[62ch] text-lg text-ink leading-relaxed">{job.summary}</p>
            )}
            <ul className="max-w-[62ch] list-disc pl-5 space-y-3 text-ink-soft leading-relaxed marker:text-rule-strong">
              {job.responsibilities.map((resp, i) => (
                <li key={i} className="pl-1">{resp}</li>
              ))}
            </ul>
            {job.technologies && <p className="text-sm text-ink-muted">{job.technologies.join(', ')}</p>}
          </article>
        ))}

        <div>
          <h3 className="mb-4 text-xl font-semibold tracking-[-0.01em] text-ink">Skills and education</h3>
          <dl className="border-b border-rule">
            {skillCategories.map((category) => (
              <ReferenceRow key={category.title} label={category.title}>
                <p className="text-ink">{category.data.join(', ')}</p>
              </ReferenceRow>
            ))}
            {educationData.map((edu) => (
              <ReferenceRow key={edu.id} label="Education">
                <p className="text-ink">{edu.name}</p>
                <p className="text-sm text-ink-muted">{edu.issuer}, <span className="tabular-nums">{edu.date}</span></p>
              </ReferenceRow>
            ))}
            {/* Certifications, hidden for now. Uses certificatesData.
            {certificatesData.map((cert) => (
              <ReferenceRow key={cert.id} label="Certification">
                <TextLink href={cert.link}>{cert.name}</TextLink>
                <p className="text-sm text-ink-muted">{cert.issuer}, <span className="tabular-nums">{cert.date}</span></p>
              </ReferenceRow>
            ))} */}
            <ReferenceRow label="Resume">
              <div className="-mt-3 -mb-1"><TextLink href={RESUME_URL}>Austin_Graham_Resume.pdf</TextLink></div>
              <p className="text-sm text-ink-muted">Full work history and project details.</p>
            </ReferenceRow>
          </dl>
        </div>
      </div>
    </Section>
  );
};

const inputClass = 'w-full px-4 py-3 bg-page border border-rule-strong text-ink hover:border-ink-muted focus:border-ink aria-[invalid=true]:border-danger transition-colors duration-150';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getValidationMessage = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Enter your name';
        return null;
      case 'email':
        if (!value.trim()) return 'Enter your email';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email';
        return null;
      case 'message':
        if (!value.trim()) return 'Enter a message';
        if (value.trim().length < 10) return 'At least 10 characters';
        return null;
      default:
        return null;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: getValidationMessage(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (botField) {
      setSubmitStatus('Message sent!');
      setFormData({ name: '', email: '', message: '' });
      setBotField('');
      return;
    }

    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const result = getValidationMessage(key, formData[key]);
      if (result) newErrors[key] = result;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      try {
        const submitData = {
          "form-name": "contact",
          ...formData,
          "subject": botField
        };

        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encode(submitData)
        });
        if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);

        setSubmitStatus('Message sent!');
        setFormData({ name: '', email: '', message: '' });
        setBotField('');
        setErrors({});
      } catch {
        setSubmitStatus('Error sending message. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const fields = [
    { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
    { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  ];

  const isError = submitStatus.includes('Error');

  return (
    <Section id="contact" title="Contact">
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-16 items-start">
        <div>
          <p className="mb-4 text-xl text-ink-soft">Available for work.</p>
          <a href="mailto:hello@austingraham.ca" className={`inline-block text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-ink break-all ${underline} decoration-2`}>
            hello@austingraham.ca
          </a>

          <dl className="mt-10 border-b border-rule">
            <ReferenceRow label="Location">
              <p className="text-ink">Toronto, ON, Canada</p>
            </ReferenceRow>
            <ReferenceRow label="Elsewhere">
              <div className="flex flex-wrap gap-x-5 -my-3">
                {socialLinks.filter((s) => s.label !== 'Email').map((social) => (
                  <TextLink key={social.label} href={social.href}>{social.label}</TextLink>
                ))}
              </div>
            </ReferenceRow>
          </dl>
        </div>

        <form
          onSubmit={handleSubmit}
          name="contact"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="subject"
          noValidate
          className="print:hidden space-y-5"
        >
          <input type="hidden" name="form-name" value="contact" />

          <div className="sr-only" aria-hidden="true">
            <label htmlFor="subject">Don&apos;t fill this out</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={botField}
              onChange={(e) => setBotField(e.target.value)}
              tabIndex={-1}
              aria-label="Leave this field empty"
            />
          </div>

          {fields.map((field) => (
            <div key={field.id}>
              <div className="flex justify-between gap-4 mb-2">
                <label htmlFor={field.id} className="text-sm font-medium text-ink">{field.label}</label>
                {errors[field.id] && <span id={`${field.id}-error`} className="text-sm text-danger">{errors[field.id]}</span>}
              </div>
              <input type={field.type} id={field.id} name={field.id} value={formData[field.id]} onChange={handleChange} required aria-invalid={!!errors[field.id]} aria-describedby={errors[field.id] ? `${field.id}-error` : undefined} autoComplete={field.autoComplete} className={inputClass} />
            </div>
          ))}

          <div>
            <div className="flex justify-between gap-4 mb-2">
              <label htmlFor="message" className="text-sm font-medium text-ink">Message</label>
              {errors.message && <span id="message-error" className="text-sm text-danger">{errors.message}</span>}
            </div>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={6} required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={`${inputClass} resize-none`} />
          </div>

          <button type="submit" disabled={isSubmitting} className={`${primaryButton} w-full disabled:opacity-50 disabled:cursor-not-allowed`}>
            <Send size={16} aria-hidden="true" />
            <span>{isSubmitting ? 'Sending...' : 'Send'}</span>
          </button>

          <div role="status" aria-live="polite">
            {submitStatus && (
              <p className={`flex items-center gap-3 p-4 border text-sm ${isError ? 'border-danger/40 text-danger' : 'border-success/40 text-success'}`}>
                {isError ? <XCircle size={18} aria-hidden="true" /> : <CheckCircle size={18} aria-hidden="true" />}
                <span>{submitStatus}</span>
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
};

const lastUpdated = new Date(__BUILD_DATE__).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

const Footer = () => {
  return (
    <footer className={container}>
      <div className={`border-t border-ink pt-5 pb-10 ${labelGrid}`}>
        <p className="mb-4 lg:mb-0 text-sm font-semibold text-ink">Austin Graham</p>
        <div className="flex flex-col md:flex-row md:justify-between gap-4">
          <div className="text-sm text-ink-muted">
            <p>© {new Date().getFullYear()}</p>
            <p>Last updated {lastUpdated}</p>
          </div>
          <ul className="flex flex-wrap md:flex-nowrap gap-x-5 -my-3">
            {socialLinks.map((social) => (
              <li key={social.label}><TextLink href={social.href}>{social.label}</TextLink></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-page font-sans text-ink antialiased">
      <a href="#main" className="print:hidden sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-ink focus:text-page focus:text-sm focus:font-semibold">
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
