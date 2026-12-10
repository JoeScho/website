import Image from 'next/image';
import { projects } from '../data/projects';
import Expandable from './Expandable';
import GameFrame from './GameFrame';
import IpPlayground from './IpPlayground';
import PhoneFrame from './PhoneFrame';
import Squiggle from './Squiggle';

// Desktop only: a picture beside each project's text. Apps show the top of their first
// screen in a phone-style card, the game a wide crop, and get-ip-range (no screenshot) a
// small example of what it does. Decorative: the same content is in the folded details.
function Preview({ project: p }) {
  const card =
    'hidden overflow-hidden border border-line bg-paper shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)] md:block';
  if (p.playground) {
    return (
      <div aria-hidden="true" className={`${card} w-72 rounded-2xl p-4 font-mono text-xs leading-relaxed`}>
        <p className="text-muted">getIPRange('10.0.0.0/30');</p>
        <p className="mt-2 text-muted">{'// 4 addresses'}</p>
        {['10.0.0.0', '10.0.0.1', '10.0.0.2', '10.0.0.3'].map((ip) => (
          <p key={ip} className="text-accent">
            {ip}
          </p>
        ))}
      </div>
    );
  }
  const shot = p.screenshots?.[0];
  if (!shot) return null;
  return (
    <div
      aria-hidden="true"
      className={`${card} relative ${p.wide ? 'aspect-video w-80 rounded-2xl' : 'h-56 w-44 rounded-t-[1.75rem] border-b-0'}`}
    >
      <Image src={shot.src} alt="" fill sizes={p.wide ? '320px' : '176px'} className="object-cover object-top" />
    </div>
  );
}

// Each project shows its name, tagline, tech and links. The full description and the
// demo (phone mockup, game or playground) fold away under "Read more and try it", so
// the section stays short but nothing interactive is lost.
export default function Projects({ downloads }) {
  return (
    <div>
      {projects.map((p, i) => {
        const id = `project-${p.id}`;
        const phone = !p.playground && !p.wide && p.screenshots?.length > 0;
        const description = (
          <div className="space-y-3 leading-relaxed text-ink/85">
            {p.description.map((d) => (
              <p key={d}>{d}</p>
            ))}
            {p.private && <p className="text-sm text-muted">The code is private, but the demo is public.</p>}
          </div>
        );
        const demo = p.playground ? (
          <IpPlayground downloads={downloads} />
        ) : p.wide ? (
          <GameFrame name={p.name} screenshots={p.screenshots} demo={p.demo} />
        ) : (
          <PhoneFrame name={p.name} screenshots={p.screenshots} demo={p.demo} />
        );

        return (
          <article key={p.id} id={id} className="scroll-mt-24">
            {i > 0 && <Squiggle className="mx-auto my-12 block sm:my-16" />}
            {/* App previews sit on the row's top border, rising out of it; the others are centred. */}
            <div
              className={`md:grid md:grid-cols-[1fr_auto] md:gap-12 ${phone ? 'md:items-end' : 'md:items-center md:pb-6'}`}
            >
              <div className={phone ? 'md:pb-6' : ''}>
                <p className="text-sm tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="display mt-1 text-3xl sm:text-4xl">{p.name}</h3>
                <p className="mt-2 max-w-2xl text-lg font-medium leading-snug">{p.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-full bg-ink/5 px-2.5 py-0.5 text-xs text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                  {p.playground && downloads && (
                    <span className="text-sm text-muted">
                      <strong className="text-accent">{downloads.toLocaleString('en-GB')}</strong> downloads in the last
                      month
                    </span>
                  )}
                </div>
              </div>
              <Preview project={p} />
            </div>
            <Expandable label="Read more and try it" className="mt-6 md:mt-0" openFor={id}>
              {p.wide ? (
                <div className="pb-8 pt-2">
                  <div className="max-w-2xl">{description}</div>
                  <div className="mt-8">{demo}</div>
                </div>
              ) : (
                <div className="grid grid-cols-1 items-start gap-10 pb-8 pt-2 md:grid-cols-2 md:gap-16">
                  {description}
                  <div className="flex justify-center">{demo}</div>
                </div>
              )}
            </Expandable>
          </article>
        );
      })}
    </div>
  );
}
