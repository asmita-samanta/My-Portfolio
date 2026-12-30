import { useEffect, useState } from 'react';
import { ArrowUpRight, FolderGit2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111116] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Full preview media */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
          {!imageFailed ? (
            <img
              src={project.screenshotUrl}
              alt={project.screenshotAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 p-8 text-center">
              <span className="font-display text-lg font-medium text-zinc-200">{project.title}</span>
              <span className="mt-1 text-xs text-zinc-400">Screenshot preview placeholder</span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
        </div>

        {/* Details body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-zinc-400 tabular-nums">
              <span>{project.category}</span>
              {project.year && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </>
              )}
              {project.technologies && project.technologies.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.technologies.join(' · ')}</span>
                </>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100"
            >
              {project.title}
            </h3>
            {!project.overview && !project.problem && (
              <p className="mt-3 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                {project.summary}
              </p>
            )}
          </div>

          {(project.overview || project.problem) && (
            <div className="grid gap-6 sm:grid-cols-2 border-t border-slate-200 dark:border-white/[0.08] pt-6">
              {project.overview && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Overview</h4>
                  <p className="mt-2 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                    {project.overview}
                  </p>
                </div>
              )}
              {project.problem && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Problem Statement</h4>
                  <p className="mt-2 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                    {project.problem}
                  </p>
                </div>
              )}
            </div>
          )}

          {project.results && (
            <div className="border-t border-slate-200 dark:border-white/[0.08] pt-6">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Results &amp; Evaluation</h4>
              <p className="mt-2 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                {project.results}
              </p>
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div className="border-t border-slate-200 dark:border-white/[0.08] pt-6">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                Key Features &amp; Implementation Details
              </h4>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-justify text-slate-600 dark:text-zinc-400">
                {project.highlights.map((highlight, index) => (
                  <li key={index} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div
            className={`flex flex-wrap items-center gap-4 border-t border-slate-200 dark:border-white/[0.08] pt-6 ${
              project.githubUrl ? 'justify-between' : 'justify-end'
            }`}
          >
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-gradient bg-accent-gradient-hover px-5 py-2.5 text-sm font-medium text-white transition-colors"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>View Source on GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
