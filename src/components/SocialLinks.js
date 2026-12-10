import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// Font Awesome 7's Medium glyph looks clipped at small sizes, so draw the three-ellipse logo.
export const MediumLogo = ({ size }) => (
  <svg
    viewBox="0 0 1043.63 592.71"
    fill="currentColor"
    aria-hidden="true"
    style={{ height: size === '2x' ? '1.25em' : '0.8em', width: 'auto' }}
    className="inline-block align-[-0.15em] text-[1em]"
  >
    <ellipse cx="294.1" cy="296.36" rx="294.1" ry="296.36" />
    <ellipse cx="770.04" cy="296.36" rx="146.69" ry="279.72" />
    <ellipse cx="984.62" cy="296.36" rx="59.01" ry="264.63" />
  </svg>
);

import { profile } from '../data/profile';

const items = [
  { label: 'LinkedIn', href: profile.links.linkedin, icon: faLinkedin },
  { label: 'GitHub', href: profile.links.github, icon: faGithub },
  { label: 'Medium', href: profile.links.medium, icon: null },
];

export default function SocialLinks({ size = '2x', className = '' }) {
  return (
    <ul className={`flex items-center gap-5 ${className}`}>
      {items.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="block text-ink transition hover:-translate-y-0.5 hover:text-accent"
          >
            {icon ? <FontAwesomeIcon icon={icon} size={size} /> : <MediumLogo size={size} />}
          </a>
        </li>
      ))}
    </ul>
  );
}
