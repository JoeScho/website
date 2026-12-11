import { experience, skills } from '../data/profile';
import { projects } from '../data/projects';

const normalise = (item) => (typeof item === 'string' ? { name: item } : item);

// Everything a skill links to: roles tagged with it or listed in its `roles`, and side
// projects whose tech list includes it or that are listed in its `projects`.
const resolve = ({ name, tag = name, roles = [], projects: extra = [], href }) => ({
  name,
  tag,
  href,
  roles: experience
    .filter((r) => roles.includes(r.id) || [...r.skills, ...(r.earlier?.skills ?? [])].includes(tag))
    .map((r) => r.id),
  projects: projects
    .filter((p) => extra.includes(p.id) || p.tech.includes(tag))
    .map(({ id, name: projectName }) => ({ id, name: projectName })),
});

export const skillGroups = skills.map(({ group, items }) => ({
  group,
  items: items.map((item) => resolve(normalise(item))),
}));

const byTag = new Map(skillGroups.flatMap((g) => g.items).map((s) => [s.tag, s]));

// For the tags on a role, which may or may not be in the skills list.
export const skillForTag = (tag) => byTag.get(tag) ?? resolve({ name: tag });
