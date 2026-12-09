import Link from 'next/link';
import {
  profile, highlights, experience, education, certifications,
} from '../data/profile';
import { formatRange } from '../lib/dates';
import Greeting from '../components/Greeting';
import SocialLinks from '../components/SocialLinks';
import SectionHeading from '../components/SectionHeading';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import { SkillFilterProvider } from '../components/SkillFilter';

const pick = (id, text) => experience.find((r) => r.id === id).points.find((p) => p.startsWith(text));

// Wellbeing-related work, quoted from the experience entries.
const wellbeingWork = [
  pick('yld-practice-lead', 'Spot unsustainable workloads'),
  pick('dunelm-tech-lead', 'Gave engineering-wide talks'),
  pick('yld-engineer-2017', 'Founded the YLD Green Team'),
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Practice Lead',
  worksFor: { '@type': 'Organization', name: 'YLD' },
  address: { '@type': 'PostalAddress', addressLocality: 'Exeter', addressCountry: 'GB' },
  url: profile.siteUrl,
  sameAs: Object.values(profile.links),
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Greenwich' },
};

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
    {children}
  </section>
);

export default function Home() {
  const [lead, ...about] = profile.about;

  return (
    <>
      <script
        type="application/ld+json"
         
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <SkillFilterProvider>
        <div className="relative overflow-hidden">
          {/* Large soft shapes behind the hero. */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-sea/15 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-64 size-[22rem] rounded-full bg-clay/15 blur-3xl" />

          <header className="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
            <p className="rise flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted" style={{ '--i': 0 }}>
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-sea opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-sea" />
              </span>
              <Greeting /> · {profile.location}
            </p>

            <h1
              className="rise mt-6 font-display text-[clamp(4.5rem,15vw,11.5rem)] font-medium leading-[0.85] tracking-[-0.04em]"
              style={{ '--i': 1, fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
            >
              Joe
              <br />
              Schofield<span className="text-clay">.</span>
            </h1>

            <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-end">
              <div className="rise" style={{ '--i': 2 }}>
                <p className="font-display text-2xl italic sm:text-3xl">{profile.role}</p>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-widest text-muted">
                  {profile.headline.map((h, i) => (
                    <li key={h}>{i > 0 && <span aria-hidden="true" className="mr-3 text-clay">/</span>}{h}</li>
                  ))}
                </ul>
              </div>
              <div className="rise" style={{ '--i': 3 }}>
                <p className="text-lg leading-relaxed sm:text-xl">{lead}</p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <SocialLinks />
                  <Link href="/cv" className="rounded-full bg-ink px-4 py-2 text-sm text-paper transition hover:opacity-85">
                    View CV
                  </Link>
                </div>
              </div>
            </div>
          </header>

          <dl className="rise relative mx-auto grid max-w-6xl grid-cols-2 border-y border-line md:grid-cols-4" style={{ '--i': 4 }}>
            {highlights.map(({ figure, label }) => (
              <div key={label} className="border-line px-5 py-7 odd:border-r md:border-r md:last:border-r-0 sm:px-8 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0">
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-medium tracking-tight sm:text-4xl">{figure}</span>
                  <span className="mt-2 block text-sm leading-snug text-muted">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <Section id="about">
          <SectionHeading index={1} title="About" />
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed md:ml-[13rem]">
            {about.map((paragraph, i) => (
              <p
                key={paragraph}
                className={i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-clay' : ''}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Section>

        <Section id="experience">
          <SectionHeading index={2} title="Experience">
            About ten years of engineering, then into leadership. Pick a skill to see where I used it.
          </SectionHeading>
          <Experience />
        </Section>

        <div className="bg-ink text-paper">
          <Section id="leadership">
            <div className="grid gap-12 md:grid-cols-[11rem_1fr] md:gap-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-60 md:pt-4">03 / How I lead</p>
              <div>
                <h2 className="sr-only">How I lead</h2>
                <blockquote className="max-w-4xl font-display text-2xl leading-snug sm:text-4xl sm:leading-tight">
                  {profile.leadership}
                </blockquote>
                <div className="mt-14 grid gap-10 border-t border-paper/20 pt-10 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] opacity-60">Qualifications</h3>
                    <ul className="space-y-2 text-lg">
                      {certifications.filter((c) => !c.startsWith('AWS')).map((c) => <li key={c}>{c}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] opacity-60">In practice</h3>
                    <ul className="space-y-3 leading-relaxed opacity-85">
                      {wellbeingWork.map((w) => <li key={w}>{w}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Section>
        </div>

        <Section id="skills">
          <SectionHeading index={4} title="Skills">
            Underlined skills link to the roles where I used them.
          </SectionHeading>
          <Skills />
        </Section>
      </SkillFilterProvider>

      <Section id="education" className="pt-0 sm:pt-0">
        <SectionHeading index={5} title="Education" />
        <div className="grid gap-10 sm:grid-cols-2 md:ml-[13rem]">
          {education.map((e) => (
            <div key={e.school}>
              <p className="font-mono text-xs text-muted">{formatRange(e.start, e.end)}</p>
              <h3 className="mt-1 font-display text-2xl font-medium">{e.school}</h3>
              <p className="italic">{e.course}</p>
              <p className="mt-3 leading-relaxed text-ink/85">{e.detail}</p>
            </div>
          ))}
          <div>
            <h3 className="mb-4 border-b border-line pb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Certifications and qualifications
            </h3>
            <ul className="space-y-2 text-lg">
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
