import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  COMPETITIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

/**
 * Generates and downloads a clean, editable HTML resume template pre-filled
 * with Asmita Samanta's portfolio details and clearly marked placeholders.
 * Opening the downloaded file in any browser lets her edit/print to PDF directly.
 */
export function downloadResumeTemplate(): void {
  const esc = (value: string) =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${esc(PROFILE.name)} — Resume</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #111827;
      line-height: 1.5;
      max-width: 820px;
      margin: 0 auto;
      padding: 40px 32px;
      background: #ffffff;
    }
    h1 { margin: 0; font-size: 28px; letter-spacing: -0.02em; }
    .subtitle { margin: 4px 0 8px; color: #4b5563; font-size: 14px; }
    .meta { font-size: 13px; color: #374151; margin-bottom: 24px; }
    h2 {
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #3730a3;
      border-bottom: 1px solid #e5e7eb;
      padding-bottom: 6px;
      margin: 24px 0 12px;
    }
    .item { margin-bottom: 14px; }
    .item-head { display: flex; justify-content: space-between; gap: 16px; font-weight: 600; font-size: 14px; }
    .item-sub { color: #4b5563; font-size: 13px; margin: 2px 0; }
    .item-desc { font-size: 13px; color: #374151; margin: 4px 0 0; text-align: justify; }
    .grid { display: flex; flex-wrap: wrap; gap: 8px 18px; font-size: 13px; }
    .note {
      margin-top: 32px;
      padding: 12px 14px;
      background: #f3f4f6;
      border-radius: 6px;
      font-size: 12px;
      color: #4b5563;
    }
    @media print {
      body { padding: 20px; }
      .note { display: none; }
    }
  </style>
</head>
<body>
  <header>
    <h1>${esc(PROFILE.name)}</h1>
    <p class="subtitle">${esc(PROFILE.roleLine)} · ${esc(PROFILE.college)} (Class of ${esc(PROFILE.graduationYear)})</p>
    <p class="meta">
      ${esc(PROFILE.email)} · ${esc(PROFILE.location)} · LinkedIn: ${esc(PROFILE.linkedinUrl || '[Add LinkedIn URL]')} · GitHub: ${esc(PROFILE.githubUrl || '[Add GitHub URL]')}
    </p>
  </header>

  <section>
    <h2>Career Objective</h2>
    <p class="item-desc">Aspiring ${esc(PROFILE.careerInterests.join(', '))} professional seeking internships, training, and entry-level opportunities to apply foundational skills in programming, data analysis, Machine Learning concepts, and connected IoT systems.</p>
  </section>

  <section>
    <h2>Education</h2>
    ${EDUCATION.map(
      (edu) => `<div class="item">
        <div class="item-head"><span>${esc(edu.degree)}</span><span>${esc(edu.period)}</span></div>
        <div class="item-sub">${esc(edu.institution)} · Score: ${esc(edu.score)}</div>
        <p class="item-desc">${esc(edu.details)}</p>
      </div>`
    ).join('')}
  </section>

  <section>
    <h2>Technical Skills</h2>
    <div class="grid">
      ${TECHNICAL_SKILLS.map((skill) => `<span><strong>${esc(skill.name)}</strong> (${esc(skill.focus)})</span>`).join('')}
    </div>
  </section>

  <section>
    <h2>Projects</h2>
    ${PROJECTS.map(
      (project) => `<div class="item">
        <div class="item-head"><span>${esc(project.title)}</span><span>${esc(project.year || '')}</span></div>
        <div class="item-sub">${esc(project.technologies && project.technologies.length > 0 ? `${project.category} · ${project.technologies.join(' · ')}` : project.category)}</div>
        <p class="item-desc">${esc(project.summary)}</p>
        ${project.results ? `<p class="item-desc"><strong>Results:</strong> ${esc(project.results)}</p>` : ''}
      </div>`
    ).join('')}
  </section>

  <section>
    <h2>Certifications</h2>
    ${CERTIFICATIONS.map(
      (item) => `<div class="item">
        <div class="item-head"><span>${esc(item.title)}</span><span>${esc(item.period)}</span></div>
        <div class="item-sub">${esc(item.organization)}</div>
        <p class="item-desc">${esc(item.summary)}</p>
      </div>`
    ).join('')}
  </section>

  <section>
    <h2>Competition</h2>
    ${COMPETITIONS.map(
      (item) => `<div class="item">
        <div class="item-head"><span>${esc(item.title)}</span><span>${esc(item.period)}</span></div>
        <div class="item-sub">${esc(item.organization)}</div>
        <p class="item-desc">${esc(item.summary)}</p>
      </div>`
    ).join('')}
  </section>

  <section>
    <h2>Achievements</h2>
    ${ACHIEVEMENTS.map(
      (item) => `<div class="item">
        <div class="item-head"><span>${esc(item.title)}</span><span>${esc(item.period)}</span></div>
        <div class="item-sub">${esc(item.organization)}</div>
        <p class="item-desc">${esc(item.summary)}</p>
      </div>`
    ).join('')}
  </section>

  <section>
    <h2>Soft Skills</h2>
    <div class="grid">
      ${SOFT_SKILLS.map((skill) => `<span>${esc(skill.name)}</span>`).join('')}
    </div>
  </section>

  <div class="note">
    Tip: Replace bracketed [placeholders] with your verified academic scores, links, and project metrics, then press Ctrl+P (or Cmd+P) to save as PDF.
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Asmita_Samanta_Resume_Template.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
