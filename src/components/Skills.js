'use client';

import { experience, skills } from '../data/profile';
import { useSkillFilter } from './SkillFilter';

const roleSkills = new Set(experience.flatMap((role) => role.skills));

const normalise = (item) => (typeof item === 'string' ? { name: item, filter: item } : item);

export default function Skills() {
  const { setSkill } = useSkillFilter();

  const showRoles = (filter) => {
    setSkill(filter);
    document.getElementById('experience')?.scrollIntoView();
  };

  return (
    <div className="grid gap-10 sm:grid-cols-2 md:ml-[13rem]">
      {skills.map(({ group, items }) => (
        <div key={group}>
          <h3 className="mb-4 border-b border-line pb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">{group}</h3>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 font-display text-xl leading-snug">
            {items.map(normalise).map(({ name, filter }) => (
              <li key={name}>
                {roleSkills.has(filter) ? (
                  <button
                    type="button"
                    onClick={() => showRoles(filter)}
                    title="Show the roles where I used this"
                    className="text-left underline decoration-clay decoration-dotted decoration-2 underline-offset-[6px] transition hover:text-clay"
                  >
                    {name}
                  </button>
                ) : (
                  <span>{name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
