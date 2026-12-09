'use client';

import { experience, skills } from '../data/profile';
import { useSkillFilter } from './SkillFilter';

const roleSkills = new Set(experience.flatMap((role) => role.skills));
const normalise = (item) => (typeof item === 'string' ? { name: item, filter: item } : item);

export default function Skills() {
  const { skill, setSkill } = useSkillFilter();

  const show = (filter) => {
    setSkill(filter);
    document.getElementById('career')?.scrollIntoView();
  };

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {skills.map(({ group, items }) => (
        <div key={group}>
          <h3 className="mb-3 font-semibold">{group}</h3>
          <ul className="flex flex-wrap gap-1.5">
            {items.map(normalise).map(({ name, filter }) => (
              <li key={name}>
                {roleSkills.has(filter) ? (
                  <button
                    type="button"
                    onClick={() => show(filter)}
                    title="Show where I used this on the timeline"
                    className={`rounded-full border px-3 py-1 text-left text-sm transition ${skill === filter ? 'border-accent bg-accent text-paper' : 'border-ink/40 hover:border-accent hover:text-accent'}`}
                  >
                    {name} <span aria-hidden="true">↗</span>
                  </button>
                ) : (
                  <span className="block rounded-full border border-line px-3 py-1 text-sm text-muted">{name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
