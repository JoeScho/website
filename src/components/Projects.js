import { projects } from '../data/projects';
import GameFrame from './GameFrame';
import IpPlayground from './IpPlayground';
import PhoneFrame from './PhoneFrame';

// A short wavy rule between projects, in the accent blue of the greeting's underline.
// The wave drifts sideways and its ends fade out.
const Squiggle = () => (
  <svg
    viewBox="0 0 72 12"
    width="72"
    height="12"
    aria-hidden="true"
    className="squiggle absolute left-1/2 top-0 -translate-x-1/2 text-accent"
  >
    {/* Longer than the box by a wavelength each side, so it can slide (see .squiggle). */}
    <path
      d="M-28 6 q 7 -6 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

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
        // The top padding is 12px more than the bottom so the squiggle, whose top edge sits on
        // the line between projects, is centred in the gap.
        const band = `relative pt-[70px] pb-[58px] first:pt-0 sm:pt-[86px] sm:pb-[74px] sm:first:pt-0 ${i % 2 ? 'band' : ''}`;
        const squiggle = i > 0 && <Squiggle />;

        // A landscape game gets the full width: text above, the screen below.
        if (p.wide) {
          return (
            <article key={p.id} id={`project-${p.id}`} className={band}>
              {squiggle}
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
            className={`grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16 ${band}`}
          >
            {squiggle}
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
