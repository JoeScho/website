import { experience, featuredSkills, profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { writing } from '../../data/writing';
import { formatRange } from '../../lib/dates';

export const dynamic = 'force-static';

// A plain-text guide for AI tools, following the llms.txt convention (llmstxt.org):
// who this is, then links to the pages worth reading. Built from the same data as the site.
export function GET() {
  const site = profile.siteUrl;
  const body = `# ${profile.name}

> ${profile.role}, based in ${profile.location}. ${profile.intro}

${profile.about.join('\n\n')}

Headline skills: ${featuredSkills.join(', ')}.

## CV

- [Full CV](${site}/cv): every role with dates, responsibilities and skills, plus education and certifications, as one page of text.

## Experience

${experience.map((r) => `- ${r.title} at ${r.company}, ${formatRange(r.start, r.end)}${r.earlier ? ` (${r.earlier.title}, ${formatRange(r.earlier.start, r.earlier.end)})` : ''}`).join('\n')}

## Projects

${projects.map((p) => `- [${p.name}](${site}/#project-${p.id}): ${p.tagline}`).join('\n')}

## Writing

${writing.map((w) => `- [${w.title}](${w.href}): ${w.summary}`).join('\n')}

## Links

- [LinkedIn](${profile.links.linkedin})
- [GitHub](${profile.links.github})
- [Medium](${profile.links.medium})
- [Contact form](${site}/#contact)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
