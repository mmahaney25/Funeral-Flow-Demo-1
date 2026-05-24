'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { href: '/intake', label: 'Intake' },
  { href: '/autofill', label: 'Autofill' },
  { href: '/letters', label: 'Letters' },
  { href: '/subscriptions', label: 'Subscriptions' },
  { href: '/phone-calls', label: 'Phone Calls' },
];

function Mark() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 34 C 14 24, 22 16, 30 10" stroke="#7d8a5a" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d="M11 26 C 4 24, 4 14, 12 12 C 18 16, 18 23, 11 26 Z" fill="#a3ad84" />
      <path d="M22 16 C 22 8, 30 4, 34 6 C 35 13, 30 19, 22 16 Z" fill="#7d8a5a" />
    </svg>
  );
}

export default function DashHeader() {
  const pathname = usePathname();

  if (pathname === '/') return null;

  return (
    <header className="dash-header">
      <div className="dash-header-inner">
        <Link href="/" className="dash-brand">
          <Mark />
          <div>
            <div className="dash-brand-name">FuneralFlow</div>
            <div className="dash-brand-sub">for Barbara M. Johnson</div>
          </div>
        </Link>
        <div className="dash-avatar">JJ</div>
      </div>

      <nav className="dash-nav">
        {tabs.map(t => {
          const active = pathname === t.href || pathname.startsWith(t.href + '/');
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`dash-tab${active ? ' active' : ''}`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
