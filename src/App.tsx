import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  COMPETITIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
  type CredentialItem,
  type ProjectItem,
} from './data/portfolioData';
import { downloadResumeTemplate } from './utils/resumeDownload';

type ProjectFilter = 'All' | ProjectItem['category'];
type CredentialTab = 'certifications' | 'competition' | 'achievements';

const PROJECT_FILTERS: ProjectFilter[] = ['All', 'AI & ML', 'IoT & Embedded', 'Software'];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CredentialItem | null>(null);
  const [credentialTab, setCredentialTab] = useState<CredentialTab>('certifications');
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [failedProjectImages, setFailedProjectImages] = useState<Record<string, boolean>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Sync dark class and localStorage preference
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isDark]);

  // Handle Escape key and scroll lock for certificate viewer modal
  useEffect(() => {
    if (!selectedCertificate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCertificate(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCertificate]);

  // Subtle intersection reveal for below-the-fold sections
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal-item');
    if (nodes.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === projectFilter);
  }, [projectFilter]);

  const activeCredentials = useMemo(() => {
    if (credentialTab === 'competition') return COMPETITIONS;
    if (credentialTab === 'achievements') return ACHIEVEMENTS;
    return CERTIFICATIONS;
  }, [credentialTab]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setFormError('Please fill in your name, email address, and message.');
      setFormSubmitted(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      setFormSubmitted(false);
      return;
    }

    setFormError('');
    setFormSubmitted(true);
  };

  const handleResetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setFormError('');
    setFormSubmitted(false);
  };

  const mailtoDraftHref = useMemo(() => {
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio inquiry from ${formData.name.trim() || 'visitor'}`
    );
    const body = encodeURIComponent(
      `${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }, [formData]);

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-slate-900 dark:bg-[#09090B] dark:text-[#F4F4F6] transition-colors duration-200">
      {/* Subtle top ambient blue-purple wash (dark mode focus, restrained) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[440px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(59,130,246,0.14),rgba(124,58,237,0.08)_45%,transparent_80%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(59,130,246,0.18),rgba(124,58,237,0.12)_48%,transparent_82%)]"
      />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onDownloadResume={downloadResumeTemplate}
      />

      <main className="relative z-10">
        {/* 1. Home / Hero Section */}
        <section id="home" className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-16 sm:pb-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Introduction & primary actions */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-zinc-400">
                  {PROFILE.roleLine}
                  <span className="mx-2 text-slate-300 dark:text-zinc-700" aria-hidden="true">·</span>
                  <span className="tabular-nums">Class of {PROFILE.graduationYear}</span>
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-slate-900 dark:text-white">
                  {PROFILE.name}
                  <span className="mt-2 block text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.2] text-accent-gradient">
                    {PROFILE.heroHeadline}
                  </span>
                </h1>

                <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                  {PROFILE.heroIntro}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={downloadResumeTemplate}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-accent-gradient bg-accent-gradient-hover px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090B]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume</span>
                  </button>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-slate-800 hover:border-slate-400 hover:bg-slate-50 dark:border-white/15 dark:bg-[#111116] dark:text-zinc-100 dark:hover:border-white/30 dark:hover:bg-[#16161E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <span>Contact Me</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right column: Profile picture */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#111116] aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[380px]">
                {!portraitFailed ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-950/80 via-[#111116] to-purple-950/80 p-6 text-center">
                    <span className="font-display text-3xl font-semibold text-white">AS</span>
                    <span className="mt-2 text-xs text-zinc-300">{PROFILE.name}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width quiet info strip below the hero split */}
          <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-slate-200 dark:border-white/[0.08] py-7 lg:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-zinc-500">Institution</dt>
              <dd className="mt-1.5 text-sm font-medium text-slate-900 dark:text-zinc-100">
                {PROFILE.college}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-zinc-500">Degree</dt>
              <dd className="mt-1.5 text-sm font-medium text-slate-900 dark:text-zinc-100">
                B.Tech, Computer Science
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-zinc-500">Graduation Year</dt>
              <dd className="mt-1.5 font-mono text-sm font-medium tabular-nums text-slate-900 dark:text-zinc-100">
                {PROFILE.graduationYear}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-zinc-500">Career Interests</dt>
              <dd className="mt-1.5 text-sm font-medium text-slate-900 dark:text-zinc-100">
                Data Analytics · AI · Data Science
              </dd>
            </div>
          </dl>
        </section>

        {/* 2. About Me Section */}
        <section id="about" className="reveal-item mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">01. Profile</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                About Me
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                Exploring how programming fundamentals, structured analytics, AI theory, and connected hardware come together to solve practical problems.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-4">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="max-w-[68ch] text-base leading-relaxed text-justify text-slate-700 dark:text-zinc-300"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Strengths */}
              <div className="border-t border-slate-200 dark:border-white/[0.08] pt-8">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Core Strengths
                </h3>
                <div className="mt-6 grid gap-8 sm:grid-cols-3">
                  {PROFILE.strengths.map((strength) => (
                    <div key={strength.index} className="space-y-2">
                      <span className="font-mono text-xs tabular-nums text-blue-600 dark:text-indigo-400">
                        {strength.index}
                      </span>
                      <h4 className="font-display text-base font-semibold text-slate-900 dark:text-zinc-100">
                        {strength.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                        {strength.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Education Section */}
        <section
          id="education"
          className="reveal-item mx-auto max-w-6xl px-6 py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/[0.06]"
        >
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">02. Academics</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Education
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 dark:divide-white/[0.08] border-y border-slate-200 dark:border-white/[0.08]">
            {EDUCATION.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-8"
              >
                <div className="sm:col-span-3">
                  <p className="font-mono text-sm tabular-nums text-slate-600 dark:text-zinc-400">
                    {item.period}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-zinc-500">{item.score}</p>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {item.institution}
                  </p>
                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                    {item.details}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Technical Skills Section */}
        <section
          id="skills"
          className="reveal-item mx-auto max-w-6xl px-6 py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/[0.06]"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">03. Toolkit</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Technical Skills
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
              Core foundations across programming, structured data analysis, Machine Learning concepts, AI theory, and connected embedded hardware.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TECHNICAL_SKILLS.map((skill) => (
              <div
                key={skill.id}
                className="group rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/60 dark:border-white/[0.08] dark:bg-[#111116] dark:hover:border-indigo-500/40"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-zinc-500">
                  <span>{skill.group}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-600 dark:text-zinc-300">
                  {skill.focus}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Projects Section */}
        <section
          id="projects"
          className="reveal-item mx-auto max-w-6xl px-6 py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/[0.06]"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">04. Selected Work</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Projects
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                Click any project card to inspect full problem statements, technologies, preview visuals, results placeholders, and repository links.
              </p>
            </div>

            {/* Interactive filter controls */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#14141B] shrink-0"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = projectFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setProjectFilter(filter)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-[#23232F] dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open details for ${project.title}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-indigo-400/60 dark:border-white/[0.08] dark:bg-[#111116] dark:hover:border-indigo-500/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {/* Screenshot / preview image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  {!failedProjectImages[project.id] ? (
                    <img
                      src={project.screenshotUrl}
                      alt={project.screenshotAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedProjectImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 p-6 text-center">
                      <span className="font-display text-base font-medium text-zinc-200">
                        {project.title}
                      </span>
                      <span className="mt-1 text-xs text-zinc-400">Preview placeholder</span>
                    </div>
                  )}
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
                    <span>{project.category}</span>
                    {project.technologies && project.technologies.length > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{project.technologies.join(' · ')}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                    {project.summary}
                  </p>

                  {project.results && (
                    <div className="mt-4 border-t border-slate-100 dark:border-white/[0.06] pt-4 text-xs leading-relaxed text-justify text-slate-500 dark:text-zinc-400">
                      <span className="font-medium text-slate-700 dark:text-zinc-300">Results: </span>
                      {project.results}
                    </div>
                  )}

                  <div className="mt-auto pt-5 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      <span>{project.overview || project.githubUrl ? 'Inspect Details' : 'View Preview'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6, 7 & 8. Certifications, Internships & Training, Achievements */}
        <section
          id="credentials"
          className="reveal-item mx-auto max-w-6xl px-6 py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/[0.06]"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">05. Background</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Certifications, Competition &amp; Achievements
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Credentials categories"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#14141B] shrink-0"
            >
              {(
                [
                  { id: 'certifications', label: 'Certifications' },
                  { id: 'competition', label: 'Competition' },
                  { id: 'achievements', label: 'Achievements' },
                ] as { id: CredentialTab; label: string }[]
              ).map((tab) => {
                const active = credentialTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCredentialTab(tab.id)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-[#23232F] dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 divide-y divide-slate-200 dark:divide-white/[0.08] border-y border-slate-200 dark:border-white/[0.08]">
            {activeCredentials.map((entry) => (
              <div key={entry.id} className="grid gap-5 py-7 sm:grid-cols-12 sm:gap-8 items-start">
                <div className="sm:col-span-3">
                  <p className="font-mono text-sm tabular-nums text-slate-600 dark:text-zinc-400">
                    {entry.period}
                  </p>
                </div>
                <div className={entry.imageUrl ? 'sm:col-span-5' : 'sm:col-span-9'}>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-zinc-100">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {entry.organization}
                  </p>
                  <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                    {entry.summary}
                  </p>
                  {entry.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(entry)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                {entry.imageUrl && (
                  <div className="sm:col-span-4">
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(entry)}
                      aria-label={`Inspect ${entry.title} certificate`}
                      className="group block w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/70 dark:border-white/10 dark:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <img
                        src={entry.imageUrl}
                        alt={entry.imageAlt || entry.title}
                        referrerPolicy="no-referrer"
                        className="aspect-[16/11] w-full rounded-lg object-contain bg-white transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 9. Soft Skills Section */}
        <section
          id="soft-skills"
          className="reveal-item mx-auto max-w-6xl px-6 py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/[0.06]"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">06. Working Style</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Soft Skills
            </h2>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {SOFT_SKILLS.map((skill, idx) => (
              <div
                key={skill.id}
                className="border-t border-slate-200 dark:border-white/[0.08] pt-5"
              >
                <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-zinc-500">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-zinc-100">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 10. Contact Section */}
        <section
          id="contact"
          className="reveal-item mx-auto max-w-6xl px-6 py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/[0.06]"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Direct details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">07. Get in Touch</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  Contact
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                  Open to conversations about internships, academic collaborations, data analytics projects, and entry-level opportunities.
                </p>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-white/[0.08] border-y border-slate-200 dark:border-white/[0.08]">
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-zinc-500">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block truncate text-sm font-medium text-slate-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400 transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#111116] dark:text-zinc-300 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-zinc-500">LinkedIn</p>
                    {PROFILE.linkedinUrl ? (
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400 transition-colors"
                      >
                        <span className="truncate max-w-[260px] sm:max-w-[300px]">{PROFILE.linkedinLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-slate-500 dark:text-zinc-400">
                        [{PROFILE.linkedinLabel}]
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-zinc-500">GitHub</p>
                    {PROFILE.githubUrl ? (
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400 transition-colors"
                      >
                        <span>{PROFILE.githubLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-slate-500 dark:text-zinc-400">
                        [{PROFILE.githubLabel}]
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#111116]">
                {formSubmitted ? (
                  <div className="space-y-4 py-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                      <Check className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                      Message Ready to Send
                    </h3>
                    <p className="text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                      Thanks, {formData.name}. Because this portfolio runs purely in the browser, you can open your email client directly with the message pre-filled, or connect a form service later.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={mailtoDraftHref}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-accent-gradient bg-accent-gradient-hover px-5 py-2 text-sm font-medium text-white"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/5 cursor-pointer"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="Your name"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/12 dark:bg-[#0B0B10] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/12 dark:bg-[#0B0B10] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
                      >
                        Subject (optional)
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                        placeholder="Internship opportunity, collaboration, or question"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/12 dark:bg-[#0B0B10] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                        placeholder="Write your message here..."
                        className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/12 dark:bg-[#0B0B10] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-accent-gradient bg-accent-gradient-hover px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-transform duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111116]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </button>

                      <span className="text-xs text-slate-500 dark:text-zinc-500">
                        Replies sent to {PROFILE.email}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-white/[0.08] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-zinc-100">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-zinc-500">
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.college}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600 dark:text-zinc-400">
            <a href="#about" className="hover:text-slate-900 dark:hover:text-zinc-100 transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-slate-900 dark:hover:text-zinc-100 transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-zinc-100 transition-colors">
              Contact
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-zinc-100 transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {selectedCertificate && selectedCertificate.imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111116] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/[0.08] px-6 py-4">
              <div className="min-w-0">
                <h3
                  id="certificate-modal-title"
                  className="truncate font-display text-lg font-semibold text-slate-900 dark:text-zinc-100"
                >
                  {selectedCertificate.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {selectedCertificate.organization}
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedCertificate.period}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-white p-4 sm:p-6">
              <img
                src={selectedCertificate.imageUrl}
                alt={selectedCertificate.imageAlt || selectedCertificate.title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
