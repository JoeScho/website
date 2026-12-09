import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { profile } from '../data/profile';

const items = [
  { label: 'LinkedIn', href: profile.links.linkedin, icon: faLinkedin },
  { label: 'GitHub', href: profile.links.github, icon: faGithub },
];

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {items.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition hover:border-ink hover:bg-ink hover:text-paper"
          >
            <FontAwesomeIcon icon={icon} />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
