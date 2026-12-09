'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { OPEN_PALETTE_EVENT, sections } from '../lib/sections';
import { toggleTheme } from '../lib/theme';

export default function CommandPalette() {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState('');

  const open = useCallback(() => {
    setQuery('');
    setActive(0);
    setNotice('');
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  const goToSection = useCallback(
    (id) => {
      if (pathname === '/') {
        document.getElementById(id)?.scrollIntoView();
        window.history.replaceState(null, '', `#${id}`);
      } else {
        router.push(`/#${id}`);
      }
    },
    [pathname, router],
  );

  const commands = useMemo(
    () => [
      ...sections.map(({ id, label }) => ({
        id: `go-${id}`,
        group: 'Go to',
        label,
        run: () => goToSection(id),
      })),
      ...projects.map((p) => ({
        id: `project-${p.id}`,
        group: 'Projects',
        label: p.name,
        run: () => goToSection(`project-${p.id}`),
      })),
      { id: 'cv', group: 'Go to', label: 'CV (printable)', run: () => router.push('/cv') },
      {
        id: 'linkedin',
        group: 'Links',
        label: 'LinkedIn',
        run: () => window.open(profile.links.linkedin, '_blank', 'noopener'),
      },
      {
        id: 'github',
        group: 'Links',
        label: 'GitHub',
        run: () => window.open(profile.links.github, '_blank', 'noopener'),
      },
      {
        id: 'medium',
        group: 'Links',
        label: 'Medium',
        run: () => window.open(profile.links.medium, '_blank', 'noopener'),
      },
      {
        id: 'copy',
        group: 'Actions',
        label: 'Copy link to this site',
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.siteUrl);
            setNotice('Link copied');
          } catch {
            setNotice(profile.siteUrl);
          }
        },
      },
      { id: 'theme', group: 'Actions', label: 'Toggle light / dark', run: toggleTheme },
    ],
    [goToSection, router],
  );

  const results = commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(query.trim().toLowerCase()));

  const runCommand = (command) => {
    if (!command) return;
    if (!command.keepOpen) close();
    command.run();
  };

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, open);
    };
  }, [open, close]);

  const onInputKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(results[active]);
    }
  };

  let lastGroup = null;

  return (
    // Clicking the backdrop closes it; Escape already does that natively for <dialog>.
    // biome-ignore lint/a11y/useKeyWithClickEvents: keyboard users close it with Escape
    <dialog
      ref={dialogRef}
      aria-label="Command menu"
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
      className="no-print m-auto mt-[15vh] w-[min(34rem,calc(100%-2rem))] rounded-2xl border border-line bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
    >
      <div className="border-b border-line px-4">
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
          aria-label="Search commands"
          placeholder="Where to?"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKeyDown}
          className="h-14 w-full bg-transparent text-lg outline-none placeholder:text-muted"
        />
      </div>
      <div id="command-list" role="listbox" aria-label="Commands" className="max-h-80 overflow-y-auto p-2">
        {results.length === 0 && <p className="px-3 py-6 text-center text-sm text-muted">Nothing matches that.</p>}
        {results.map((command, index) => {
          const header = command.group !== lastGroup ? command.group : null;
          lastGroup = command.group;
          return (
            <div key={command.id} role="presentation">
              {header && (
                <p className="px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-widest text-muted">{header}</p>
              )}
              <div
                id={`cmd-${command.id}`}
                role="option"
                aria-selected={index === active}
                tabIndex={-1}
                onMouseEnter={() => setActive(index)}
                onClick={() => runCommand(command)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') runCommand(command);
                }}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm ${index === active ? 'bg-ink text-paper' : ''}`}
              >
                {command.label}
                {index === active && (
                  <span aria-hidden="true" className="font-mono text-xs opacity-70">
                    ↵
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <p
        aria-live="polite"
        className="flex justify-between border-t border-line px-4 py-2 font-mono text-[11px] text-muted"
      >
        <span>{notice || '↑↓ to move · ↵ to select · esc to close'}</span>
      </p>
    </dialog>
  );
}
