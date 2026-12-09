'use client';

import { getIPRange } from 'get-ip-range';
import { useState } from 'react';

const presets = ['192.168.1.134/29', '10.0.0.1-10.0.0.12', '::ffff:102:304/126', '10.0.0.0/8'];
const SHOWN = 64;

const run = (input) => {
  const parts = input
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (!parts.length) return { ips: [] };
  try {
    return { ips: getIPRange(...parts.slice(0, 2)) };
  } catch (error) {
    return { error: error.message };
  }
};

// The real npm package, running in the browser.
export default function IpPlayground({ downloads }) {
  const [input, setInput] = useState(presets[0]);
  const { ips, error } = run(input);
  const call = input
    .split(',')
    .map((p) => `'${p.trim()}'`)
    .filter((p) => p !== "''")
    .join(', ');

  return (
    <div className="w-full rounded-2xl border border-line bg-paper-raised p-5 sm:p-6">
      <label htmlFor="ip-input" className="text-sm font-semibold">
        Try it: type a CIDR, a range, or two IPs separated by a comma
      </label>
      <input
        id="ip-input"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        spellCheck={false}
        autoComplete="off"
        className="mt-2 w-full rounded-lg border border-line bg-paper px-3 py-2.5 font-mono text-sm outline-none focus:border-accent"
      />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setInput(p)}
            className={`rounded-full border px-2.5 py-0.5 font-mono text-xs transition ${input === p ? 'border-accent text-accent' : 'border-line text-muted hover:text-ink'}`}
          >
            {p}
          </button>
        ))}
      </div>

      <pre className="mt-4 overflow-x-auto rounded-lg bg-paper p-3 font-mono text-xs leading-relaxed">
        <span className="text-muted">{"import { getIPRange } from 'get-ip-range';\n\n"}</span>
        getIPRange({call});
      </pre>

      <div className="mt-4 min-h-40" aria-live="polite">
        {error ? (
          <p className="font-mono text-sm text-red-600 dark:text-red-400">Error: {error}</p>
        ) : (
          <>
            <p className="text-sm text-muted">
              {ips.length.toLocaleString('en-GB')} address{ips.length === 1 ? '' : 'es'}
              {ips.length > SHOWN && `, first ${SHOWN} shown`}
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 font-mono text-xs sm:grid-cols-3">
              {ips.slice(0, SHOWN).map((ip) => (
                <li key={ip} className="truncate">
                  {ip}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {downloads && (
        <p className="mt-4 border-t border-line pt-3 text-sm text-muted">
          <strong className="text-ink">{downloads.toLocaleString('en-GB')}</strong> downloads from npm in the last month
        </p>
      )}
    </div>
  );
}
