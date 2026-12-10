import PrintButton from '../../components/PrintButton';
import { certifications, education, experience, profile, skills } from '../../data/profile';
import { formatRange } from '../../lib/dates';

export const metadata = {
  title: 'CV',
  description: `CV for ${profile.name}, ${profile.role}.`,
};

const skillName = (item) => (typeof item === 'string' ? item : item.name);

const Heading = ({ children }) => (
  <h2 className="mb-4 mt-10 border-b border-line pb-1 font-mono text-xs uppercase tracking-[0.2em] text-muted print:mb-1.5 print:mt-3 print:text-[7.5pt] print:border-black/30 print:text-black/60">
    {children}
  </h2>
);

export default function CV() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 text-[15px] leading-relaxed sm:px-8 print:max-w-none print:p-0 print:text-[8.6pt] print:leading-snug">
      <div className="no-print mb-10 flex items-center justify-between gap-4 rounded-xl border border-line p-4">
        <p className="text-sm text-muted">
          Everything on this site in one document, laid out for printing or saving as a PDF.
        </p>
        <PrintButton />
      </div>

      <header>
        <h1 className="font-display text-5xl font-medium tracking-tight print:text-[20pt] print:leading-none">
          {profile.name}
        </h1>
        <p className="mt-1 text-lg print:text-[10pt]">
          {profile.role} · {profile.headline.join(' · ')}
        </p>
        <p className="mt-1 font-mono text-xs text-muted print:text-black/70">
          {profile.location} · linkedin.com/in/joescho · github.com/JoeScho · medium.com/@joescho ·{' '}
          {profile.siteUrl.replace(/^https:\/\/(www\.)?/, '')}
        </p>
      </header>

      <Heading>About</Heading>
      <div className="space-y-3 print:space-y-1">
        {[...profile.about, profile.leadership].map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <Heading>Experience</Heading>
      <div className="space-y-6 print:space-y-2">
        {experience.map((role) => (
          <section key={role.id} className="break-inside-avoid-page">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-display text-xl font-medium print:text-[10pt] print:font-bold">
                {role.title}, {role.company}
              </h3>
              <p className="font-mono text-xs text-muted print:text-black/70">
                {formatRange(role.start, role.end)} · {role.location}
              </p>
            </div>
            {role.summary && <p className="mt-1">{role.summary}</p>}
            <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-muted print:mt-0.5 print:space-y-0 print:pl-4">
              {role.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-muted print:mt-0.5 print:text-[7.5pt] print:text-black/70">
              Skills: {role.skills.join(', ')}
            </p>
          </section>
        ))}
      </div>

      <Heading>Education</Heading>
      {education.map((e) => (
        <section key={e.school} className="break-inside-avoid-page">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-display text-xl font-medium print:text-[10pt] print:font-bold">
              {e.school}, {e.course}
            </h3>
            <p className="font-mono text-xs text-muted print:text-black/70">{formatRange(e.start, e.end)}</p>
          </div>
          <p className="mt-1">{e.detail}</p>
        </section>
      ))}

      <Heading>Certifications and qualifications</Heading>
      <ul className="list-disc space-y-1 pl-5 marker:text-muted print:columns-3 print:space-y-0 print:pl-4">
        {certifications.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <Heading>Skills</Heading>
      <dl className="space-y-2 print:space-y-0.5">
        {skills.map(({ group, items }) => (
          <div key={group} className="break-inside-avoid-page">
            <dt className="inline font-semibold">{group}: </dt>
            <dd className="inline">{items.map(skillName).join(', ')}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
