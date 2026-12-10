'use client';

import { featuredSkills } from '../data/profile';
import { skillGroups } from '../lib/skills';
import { useSkillFilter } from './SkillFilter';

const pill = 'rounded-full border px-3 py-1 text-left text-sm transition';
const idle = 'border-ink/40 hover:border-accent hover:text-accent';
// Headline skills: tinted accent so they stand out above the full list.
const featured = 'border-accent/60 bg-accent/10 hover:border-accent hover:text-accent';

function SkillLink({ item, highlight = false }) {
  const rest = highlight ? featured : idle;
  const { skill, setSkill } = useSkillFilter();

  if (item.roles.length) {
    const on = skill?.tag === item.tag;
    return (
      <button
        type="button"
        onClick={() => {
          setSkill(item);
          document.getElementById('career')?.scrollIntoView();
        }}
        title="Show where I used this on the timeline"
        className={`${pill} ${on ? 'border-accent bg-accent text-paper' : rest}`}
      >
        {item.name} <span aria-hidden="true">↗</span>
      </button>
    );
  }

  const project = item.projects[0];
  const href = item.href ?? (project && `#project-${project.id}`);
  if (!href) return <span className={`block ${pill} border-line text-muted`}>{item.name}</span>;

  const external = href.startsWith('http');
  return (
    <a
      href={href}
      title={project ? `See ${project.name}` : undefined}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className={`block ${pill} ${rest}`}
    >
      {item.name} <span aria-hidden="true">{external ? '↗' : '↑'}</span>
    </a>
  );
}

export default function Skills() {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {skillGroups.map(({ group, items }) => (
        <div key={group}>
          <h3 className="mb-3 font-semibold">{group}</h3>
          <ul className="flex flex-wrap gap-1.5">
            {items.map((item) => (
              <li key={item.name}>
                <SkillLink item={item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const allSkills = skillGroups.flatMap((g) => g.items);

export function FeaturedSkills() {
  return (
    <ul className="flex flex-wrap gap-2">
      {featuredSkills.map((name) => {
        const item = allSkills.find((s) => s.name === name);
        if (!item) throw new Error(`Featured skill "${name}" is not in the skills list`);
        return (
          <li key={name}>
            <SkillLink item={item} highlight />
          </li>
        );
      })}
    </ul>
  );
}
