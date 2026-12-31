import Link from 'next/link';

export function Logo() {
  return (
    <svg aria-hidden="true" height="32" viewBox="0 0 92 100" width="32">
      <path d="M0 0h25v100H0z" fill="#8b6cf6" />
      <path d="M67 0h25v100H67z" fill="#45c9b8" />
      <path d="M0 0h28l64 100H64z" fill="#cbbcff" />
    </svg>
  );
}

const mainLinks = [
  { href: '/games', label: 'Games' },
  { href: '/updates', label: 'Updates' },
  { href: '/about', label: 'About us' },
  { href: '/support', label: 'Help' },
];

const footerLinks = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/contact', label: 'Contact' },
  { href: '/credits', label: 'Credits' },
];

export function SiteTop() {
  return (
    <header className="top">
      <Link className="brand" href="/">
        <Logo />
        Neo Game Labs
      </Link>
      <nav aria-label="Main" className="links">
        {mainLinks.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteBottom() {
  return (
    <footer className="bottom">
      <span>© {new Date().getFullYear()} Neo Game Labs</span>
      <nav aria-label="Footer" className="links">
        {footerLinks.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
