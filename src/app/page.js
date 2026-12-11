import Link from 'next/link';
import Arrow from '../components/Arrow';
import Career from '../components/Career';
import ContactForm from '../components/ContactForm';
import Expandable from '../components/Expandable';
import Greeting from '../components/Greeting';
import Location from '../components/Location';
import Portrait from '../components/Portrait';
import Projects from '../components/Projects';
import { SkillFilterProvider } from '../components/SkillFilter';
import Skills, { FeaturedSkills } from '../components/Skills';
import SocialLinks, { MediumLogo } from '../components/SocialLinks';
import Squiggle from '../components/Squiggle';
import WavingHand from '../components/WavingHand';
import WavyOutline from '../components/WavyOutline';
import { certifications, education, experience, profile, skills, testimonials } from '../data/profile';
import { writing } from '../data/writing';
import { formatMonth, formatRange } from '../lib/dates';
import { skillGroups } from '../lib/skills';

// Refresh the npm download count once a day.
export const revalidate = 86400;

const getDownloads = async () => {
  try {
    const res = await fetch('https://api.npmjs.org/downloads/point/last-month/get-ip-range', { next: { revalidate } });
    if (!res.ok) return null;
    const { downloads } = await res.json();
    return Number.isFinite(downloads) ? downloads : null;
  } catch {
    return null;
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Practice Lead',
  worksFor: { '@type': 'Organization', name: 'YLD' },
  address: { '@type': 'PostalAddress', addressLocality: 'Exeter', addressCountry: 'GB' },
  url: profile.siteUrl,
  sameAs: Object.values(profile.links),
  image: `${profile.siteUrl}/joe.jpg`,
  description: profile.intro,
  hasOccupation: { '@type': 'Occupation', name: 'Practice Lead', skills: profile.headline.join(', ') },
  knowsAbout: skills.flatMap(({ group, items }) =>
    items.map((i) => `${group === 'AWS' ? 'AWS ' : ''}${typeof i === 'string' ? i : i.name}`),
  ),
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'University of Greenwich' },
    ...[...new Set(experience.map((r) => r.company))]
      .filter((c) => c !== 'YLD')
      .map((name) => ({ '@type': 'Organization', name })),
  ],
};

// The scroll margin offsets the top padding, so a jump lands with the heading just under
// the logo. `flush` drops the bottom padding for a section whose content brings its own.
const Section = ({ id, title, wide = false, band = false, flush = false, children }) => (
  <section
    id={id}
    className={`mx-auto scroll-mt-8 px-6 pt-16 sm:-scroll-mt-6 sm:pt-24 ${flush ? '' : 'pb-16 sm:pb-24'} ${wide ? 'max-w-5xl' : 'max-w-3xl'} ${band ? 'band' : ''}`}
  >
    {title && <h2 className="display mb-8 text-4xl sm:text-5xl">{title}</h2>}
    {children}
  </section>
);

// One post in the Writing section: date and blog, linked title, one-line summary.
const Post = ({ post }) => (
  <article>
    <p className="text-sm tabular-nums text-muted">
      {formatMonth(post.date)} · {post.blog}
    </p>
    <h3 className="mt-1 text-xl font-bold tracking-tight">
      <a
        href={post.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-line underline-offset-4 transition hover:decoration-accent"
      >
        {post.title}
      </a>
    </h3>
    <p className="mt-1 text-lg leading-relaxed">{post.summary}</p>
  </article>
);

const skillCount = skillGroups.reduce((n, g) => n + g.items.length, 0);

// The newest post is always shown; the rest fold away under it.
const older = writing.slice(1);

export default async function Home() {
  const downloads = await getDownloads();
  const now = new Date().toISOString().slice(0, 7);

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: our own JSON-LD, with < escaped
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <header className="band mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center px-6 pt-24 text-center sm:pt-0">
        <Greeting />
        <h1 className="display mt-6 text-[clamp(3.5rem,12vw,8.5rem)] leading-[0.88]">{profile.name}</h1>
        <p className="mt-8 text-lg sm:text-xl">
          <strong>Practice Lead</strong> at <strong>YLD</strong>, based in <Location label={profile.location} /> 🧑‍💻
        </p>
        <p className="mt-3 max-w-xl text-balance text-muted">{profile.hook}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <SocialLinks />
          <Link
            href="/cv"
            className="rounded-full border border-line px-4 py-2 text-sm font-semibold transition hover:border-ink"
          >
            View CV
          </Link>
        </div>
        <a
          id="hero-arrow"
          href="#about"
          className="arrow-button mt-16 grid size-12 place-items-center rounded-full text-ink"
        >
          <span className="sr-only">Scroll to About</span>
          <Arrow direction="down" className="size-8" />
        </a>
      </header>

      <SkillFilterProvider>
        <Section id="about" title="About">
          {/* The photo floats right with its top level with the heading's, and the text
              wraps round it. */}
          <div className="flow-root">
            <div className="float-right -mt-[4.5rem] ml-3 w-[min(10.5rem,40vw)] sm:-mt-32 sm:ml-6 sm:w-80">
              <Portrait src="/joe.jpg" alt={`Photo of ${profile.name}`} />
            </div>
            <div className="space-y-5 text-lg leading-relaxed">
              {[...profile.about, profile.leadership].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          {/* Phones have the corner button for this (ScrollButton.js). */}
          <a
            href="#career"
            className="arrow-button mx-auto mt-12 hidden size-12 place-items-center rounded-full text-ink sm:-mb-8 sm:grid"
          >
            <span className="sr-only">Scroll to Career</span>
            <Arrow direction="down" className="size-8" />
          </a>
        </Section>

        <Section id="career" band>
          <Career title="Career" now={now} />
        </Section>

        <Section id="recommendations" title="Recommendations">
          <div>
            {testimonials.map((t, i) => (
              <figure key={t.name}>
                {i > 0 && <Squiggle className="mx-auto my-10 block" />}
                <blockquote className="border-l-2 border-accent pl-5 text-lg leading-relaxed">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="mt-3 pl-5 text-sm text-muted">
                  <span className="font-semibold text-ink">{t.name}</span>, {t.context}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            <a
              href={`${profile.links.linkedin}details/recommendations/`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-ink"
            >
              Full recommendations on LinkedIn
            </a>
          </p>
        </Section>

        <Section id="projects" title="Things I've built" wide band>
          <Projects downloads={downloads} />
        </Section>

        <Section id="writing" title="Writing">
          <Post post={writing[0]} />
          {older.length > 0 && (
            <Expandable label={`See ${older.length} more ${older.length === 1 ? 'post' : 'posts'}`} className="mt-8">
              <ul className="space-y-8 pb-8 pt-3">
                {older.map((w) => (
                  <li key={w.id}>
                    <Post post={w} />
                  </li>
                ))}
              </ul>
            </Expandable>
          )}
          <p className="mt-6">
            <a
              href={profile.links.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-grid h-11 w-44 place-items-center text-sm font-semibold transition-colors hover:text-paper"
            >
              <WavyOutline
                width={176}
                height={44}
                className="fill-paper stroke-accent transition-colors group-hover:fill-accent"
              />
              <span className="relative inline-flex items-center gap-1.5">
                Read more on
                <span className="text-[1.25em] leading-none">
                  <MediumLogo size="1x" />
                </span>
                <span className="sr-only"> Medium</span>
              </span>
            </a>
          </p>
        </Section>

        <Section id="skills" title="Skills" band>
          <FeaturedSkills />
          <Expandable label={`See all ${skillCount} skills`} className="mt-8">
            <p className="pb-6 pt-1 text-muted">
              Select a skill to see the roles where I used it, or the project that shows it.
            </p>
            <div className="pb-8">
              <Skills />
            </div>
          </Expandable>
        </Section>
      </SkillFilterProvider>

      <Section id="education" title="Education">
        {education.map((e) => (
          <div key={e.school}>
            <p className="text-sm tabular-nums text-muted">{formatRange(e.start, e.end)}</p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight">
              {e.course} <span className="font-normal text-muted">at</span> {e.school}
            </h3>
            <p className="mt-2 text-lg leading-relaxed">
              {e.highlight && e.detail.startsWith(e.highlight) ? (
                <>
                  <span className="wavy-underline font-semibold">{e.highlight}</span>
                  {e.detail.slice(e.highlight.length)}
                </>
              ) : (
                e.detail
              )}
            </p>
          </div>
        ))}
        <h3 className="mt-10 font-semibold">Certifications and qualifications</h3>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-lg marker:text-accent">
          {certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Section>

      <Section
        id="contact"
        title={
          <>
            Get in touch <WavingHand />
          </>
        }
        band
      >
        <p className="-mt-4 mb-8 text-lg text-muted">
          Want to talk about engineering leadership, mentoring, or something on this page? Send me a message and I'll
          reply by email.
        </p>
        <ContactForm />
      </Section>
    </>
  );
}
