import { projects } from '../data/projects';
import GameFrame from './GameFrame';
import IpPlayground from './IpPlayground';
import PhoneFrame from './PhoneFrame';

export default function Projects({ downloads }) {
  return (
    <div>
      {projects.map((p, i) => {
        const text = (
          <>
            <p className="text-sm tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="display mt-1 text-4xl sm:text-5xl">{p.name}</h3>
            <p className="mt-3 text-xl font-medium leading-snug">{p.tagline}</p>
            <div className="mt-4 space-y-3 leading-relaxed text-ink/85">
              {p.description.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full bg-ink/5 px-2.5 py-0.5 text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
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
              {p.private && <span className="text-sm text-muted">The code is private, but the demo is public.</span>}
            </div>
          </>
        );

        // Every other project sits on a raised band that runs the full width of the window.
        // The shadow paints the band past the column and the clip-path trims it top and
        // bottom; neither widens the page the way a 100vw element would.
        const band = `py-20 ${i % 2 ? 'bg-paper-raised shadow-[0_0_0_100vmax_var(--paper-raised)] [clip-path:inset(0_-100vmax)]' : ''}`;

        // A landscape game gets the full width: text above, the screen below.
        if (p.wide) {
          return (
            <article key={p.id} id={`project-${p.id}`} className={band}>
              <div className="max-w-2xl">{text}</div>
              <div className="mt-10">
                <GameFrame name={p.name} screenshots={p.screenshots} demo={p.demo} />
              </div>
            </article>
          );
        }

        return (
          <article
            key={p.id}
            id={`project-${p.id}`}
            className={`grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16 ${band}`}
          >
            <div className={i % 2 ? 'md:order-2' : ''}>{text}</div>
            <div className={`flex justify-center ${i % 2 ? 'md:order-1' : ''}`}>
              {p.playground ? (
                <IpPlayground downloads={downloads} />
              ) : (
                <PhoneFrame name={p.name} screenshots={p.screenshots} demo={p.demo} />
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
