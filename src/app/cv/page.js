import PrintButton from '../../components/PrintButton';
import Squiggle from '../../components/Squiggle';
import { certifications, cvLeaveOut, education, experience, profile, skills } from '../../data/profile';
import { formatMonth, formatRange } from '../../lib/dates';

export const metadata = {
  title: 'CV',
  description: `CV for ${profile.name}, ${profile.role}.`,
};

// Phone and personal email come only from a local .env.local, so they appear in a PDF
// printed from a local server but never on the public site.
const phone = process.env.CV_PHONE;
const email = process.env.CV_EMAIL;

const skillName = (item) => (typeof item === 'string' ? item : item.name);

const cvSkills = skills.map(({ group, items }) => ({
  group,
  items: items.map(skillName).filter((name) => !cvLeaveOut.includes(name)),
}));

const Points = ({ items }) => (
  <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-muted print:mt-0.5 print:space-y-0 print:pl-4">
    {items.map((p) => (
      <li key={p}>{p}</li>
    ))}
  </ul>
);
const bare = (url) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

const link = 'underline decoration-accent decoration-2 underline-offset-4 hover:text-accent print:decoration-1';

const contacts = [
  { label: profile.location },
  phone && { label: phone, href: `tel:${phone.replace(/\s/g, '')}` },
  email && { label: email, href: `mailto:${email}` },
  { label: bare(profile.siteUrl), href: profile.siteUrl },
  ...Object.values(profile.links).map((href) => ({ label: bare(href), href })),
].filter(Boolean);

const Heading = ({ children }) => (
  <h2 className="display mb-5 mt-14 flex items-center gap-4 text-3xl print:mb-1.5 print:mt-4 print:gap-2.5 print:text-[14pt]">
    {children}
    <Squiggle className="print:h-2 print:w-12" />
  </h2>
);

const Pills = ({ items }) => (
  <ul className="flex flex-wrap gap-1.5 print:gap-1">
    {items.map((t) => (
      <li
        key={t}
        className="rounded-full bg-ink/5 px-2.5 py-0.5 text-xs text-muted print:px-1.5 print:py-px print:text-[6.5pt]"
      >
        {t}
      </li>
    ))}
  </ul>
);

const Dates = ({ children }) => <p className="text-sm tabular-nums text-muted print:text-[7.5pt]">{children}</p>;

export default function CV() {
  const [title, company] = profile.role.split(' at ');

  return (
    <article className="mx-auto max-w-3xl px-5 pb-12 pt-28 text-[15px] leading-relaxed sm:px-8 sm:pt-20 print:max-w-none print:p-0 print:text-[8.6pt] print:leading-snug">
      <header>
        <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="display text-6xl leading-[0.9] print:text-[30pt]">{profile.name}</h1>
          <div className="no-print self-center sm:self-auto">
            <PrintButton />
          </div>
        </div>
        <p className="mt-4 text-lg print:mt-2 print:text-[11pt]">
          <strong>{title}</strong> at <strong>{company}</strong>
          <span className="text-muted"> · {profile.headline.join(' · ')}</span>
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm print:mt-1.5 print:gap-x-2.5 print:text-[7.5pt]">
          {contacts.map((c) => (
            <li key={c.label}>
              {c.href ? (
                <a href={c.href} className={link}>
                  {c.label}
                </a>
              ) : (
                c.label
              )}
            </li>
          ))}
        </ul>
      </header>

      <Heading>About</Heading>
      <p>{profile.cvSummary}</p>

      <Heading>Experience</Heading>
      <div className="space-y-10 print:space-y-2.5">
        {experience.map((role) => (
          <section key={role.id} className="break-inside-avoid-page">
            <Dates>
              {formatRange(role.start, role.end)} · {role.location}
              {role.earlier && ` · ${role.title} since ${formatMonth(role.earlier.end)}`}
            </Dates>
            <h3 className="mt-0.5 text-2xl font-bold tracking-tight print:mt-0 print:text-[11pt]">
              {role.title} <span className="font-normal text-muted">at</span> {role.company}
            </h3>
            {role.summary && <p className="mt-2 print:mt-0.5">{role.summary}</p>}
            <Points items={role.points} />
            {role.earlier && (
              <>
                <h4 className="mt-3 font-semibold print:mt-1">
                  {role.earlier.title}{' '}
                  <span className="font-normal text-muted">· {formatRange(role.earlier.start, role.earlier.end)}</span>
                </h4>
                <Points items={role.earlier.points} />
              </>
            )}
            {/* Screen only: on paper they crowd an engineering-manager CV. */}
            <div className="mt-3 print:hidden">
              <Pills items={role.skills} />
            </div>
          </section>
        ))}
      </div>

      <Heading>Education</Heading>
      {education.map((e) => (
        <section key={e.school} className="break-inside-avoid-page">
          <Dates>{formatRange(e.start, e.end)}</Dates>
          <h3 className="mt-0.5 text-2xl font-bold tracking-tight print:mt-0 print:text-[11pt]">
            {e.course} <span className="font-normal text-muted">at</span> {e.school}
          </h3>
          <p className="mt-2 print:mt-0.5">
            {e.highlight && e.detail.startsWith(e.highlight) ? (
              <>
                <span className="font-semibold">{e.highlight}</span>
                {e.detail.slice(e.highlight.length)}
              </>
            ) : (
              e.detail
            )}
          </p>
        </section>
      ))}

      <Heading>Certifications</Heading>
      <ul className="list-disc space-y-1 pl-5 marker:text-muted print:columns-2 print:space-y-0 print:pl-4">
        {certifications.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <Heading>Skills</Heading>
      <div className="grid gap-5 sm:grid-cols-2 print:grid-cols-2 print:gap-x-6 print:gap-y-1.5">
        {cvSkills.map(({ group, items }) => (
          <div key={group} className="break-inside-avoid-page">
            <h3 className="mb-1.5 font-semibold print:mb-0.5">{group}</h3>
            <Pills items={items} />
          </div>
        ))}
      </div>
    </article>
  );
}
