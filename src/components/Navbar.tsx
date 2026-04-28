'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/courses', label: 'Courses' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="site-header" id="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">
          <Image
            src="/assets/logo-icon.png"
            alt="VirTech Academy Logo"
            className="logo-img"
            width={46}
            height={46}
          />
          <div className="brand-text">
            <div className="brand-title">VirTech Academy</div>
            <div className="brand-sub">Telugu-first Data Analytics</div>
          </div>
        </Link>

        <nav className="nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? 'active' : ''}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="cta-area">
          <Link href="/register" className="btn primary">
            Reserve Seat
          </Link>
        </div>

        <button
          className={`hamburger${open ? ' open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav className={`mobile-nav${open ? ' open' : ''}`}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/register" className="btn primary" style={{ marginTop: 8 }} onClick={() => setOpen(false)}>
          Reserve Seat
        </Link>
      </nav>
    </header>
  );
}
