'use client';

import { useState } from 'react';
import { experience } from '../data/profile';
import { formatDuration, formatRange } from '../lib/dates';
import { companyAccent } from '../lib/companies';
import { useSkillFilter } from './SkillFilter';

const PREVIEW_POINTS = 4;

// Skills ordered by how many roles list them, then alphabetically.
const allSkills = Object.entries(
  experience.flatMap((role) => role.skills).reduce((counts, s) => ({ ...counts, [s]: (counts[s] ?? 0) + 1 }), {}),
)
  .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
  .map(([name]) => name);

function Chip({ selected, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-full border px-3 py-1 text-xs transition ${selected
        ? 'border-ink bg-ink text-paper'
        : 'border-line text-muted hover:border-ink hover:text-ink'}`}
    >
      {children}
    </button>
  );
}

function Role({ role, dimmed, skill, onSkill }) {
  const [expanded, setExpanded] = useState(false);
  const accent = companyAccent(role.company);
  const duration = formatDuration(role.start, role.end);
  const points = expanded ? role.points : role.points.slice(0, PREVIEW_POINTS);
  const hidden = role.points.length - PREVIEW_POINTS;

  return (
    <li className={`grid gap-2 transition-opacity duration-300 md:grid-cols-[11rem_1fr] md:gap-8 ${dimmed ? 'opacity-35' : ''}`}>
      <div className="font-mono text-xs leading-relaxed text-muted md:pt-1.5 md:text-right">
        <p className="text-ink">{formatRange(role.start, role.end)}</p>
        {duration && <p>{duration}</p>}
        <p>{role.location}</p>
      </div>

      <article className="relative border-l border-line pb-12 pl-6 sm:pl-8">
        <span aria-hidden="true" className={`absolute -left-[5px] top-2.5 size-[9px] rounded-full ring-4 ring-paper ${accent.bg}`} />
        <p className={`font-mono text-xs font-medium uppercase tracking-[0.2em] ${accent.text}`}>{role.company}</p>
        <h3 className="mt-1 font-display text-2xl font-medium tracking-tight sm:text-3xl">{role.title}</h3>

        {!dimmed && (
          <>
            {role.summary && <p className="mt-3 max-w-2xl text-lg leading-relaxed">{role.summary}</p>}
            <ul className="mt-4 max-w-2xl space-y-2.5">
              {points.map((point) => (
                <li key={point} className="relative pl-5 leading-relaxed text-ink/85 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-muted">
                  {point}
                </li>
              ))}
            </ul>
            {hidden > 0 && (
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                aria-expanded={expanded}
                className="mt-3 font-mono text-xs text-muted underline decoration-dotted underline-offset-4 hover:text-ink"
              >
                {expanded ? 'Show fewer' : `Show ${hidden} more`}
              </button>
            )}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {role.skills.map((s) => (
                <Chip key={s} selected={skill === s} onClick={() => onSkill(skill === s ? null : s)}>{s}</Chip>
              ))}
            </div>
          </>
        )}
      </article>
    </li>
  );
}

export default function Experience() {
  const { skill, setSkill } = useSkillFilter();
  const matching = skill ? experience.filter((r) => r.skills.includes(skill)) : experience;

  return (
    <>
      <div className="mb-10 md:pl-[13rem]">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">Filter by skill</p>
        <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&>button]:shrink-0">
          <Chip selected={!skill} onClick={() => setSkill(null)}>All roles</Chip>
          {allSkills.map((s) => (
            <Chip key={s} selected={skill === s} onClick={() => setSkill(skill === s ? null : s)}>{s}</Chip>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 min-h-5 text-sm text-muted">
          {skill && (
            <>
              {matching.length} of {experience.length} roles list <strong className="text-ink">{skill}</strong>.{' '}
              <button type="button" onClick={() => setSkill(null)} className="underline underline-offset-4 hover:text-ink">
                Clear
              </button>
            </>
          )}
        </p>
      </div>

      <ol>
        {experience.map((role) => (
          <Role
            key={role.id}
            role={role}
            dimmed={Boolean(skill) && !role.skills.includes(skill)}
            skill={skill}
            onSkill={setSkill}
          />
        ))}
      </ol>
    </>
  );
}
