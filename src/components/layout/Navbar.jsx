import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Emblem from '../ui/Emblem';
import Button from '../ui/Button';
import { DEFAULT_HUE, FAVOURITES_HUE, SECTIONS } from '../../config/sections';
import { useFavourites } from '../../context/FavouritesContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', hue: DEFAULT_HUE, end: true },
  ...SECTIONS.map((section) => ({ to: `/${section.id}`, label: section.label, hue: section.hue })),
  { to: '/favourites', label: 'Favourites', hue: FAVOURITES_HUE }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { items } = useFavourites();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const renderLink = (link, extraClass = '') => (
    <NavLink
      key={link.to}
      to={link.to}
      end={link.end}
      style={{ '--accent': link.hue }}
      className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''} ${extraClass}`}
    >
      {link.label}
      {link.to === '/favourites' && items.length > 0 && (
        <span className="ml-2 font-marker text-sm text-geo">{items.length}</span>
      )}
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-40 bg-cave text-bone">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3 text-bone">
          <Emblem className="h-8 w-7 text-bone" eye="var(--color-cave)" />
          <span className="font-display text-lg font-bold tracking-wide">Hallownest Archive</span>
          <span className="hidden -rotate-6 font-marker text-sm text-geo sm:inline" aria-hidden="true">
            fan page!
          </span>
        </Link>

        <nav aria-label="Main" className="hidden h-full items-stretch gap-8 lg:flex">
          {NAV_LINKS.map((link) => renderLink(link))}
        </nav>

        <div className="flex items-center gap-3">
          <Button to="/wander" variant="ghost" size="small" className="hidden sm:inline-block">
            Wander
          </Button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
            className="flex size-10 items-center justify-center text-bone lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M5 5 L19 19 M19 5 L5 19" /> : <path d="M4 7 H20 M4 12 H20 M4 17 H20" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="bg-cave lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-5 pb-3 sm:px-8">
            {NAV_LINKS.map((link) => renderLink(link, '!h-12'))}
            <NavLink to="/wander" className="nav-link !h-12" style={{ '--accent': DEFAULT_HUE }}>
              Wander
            </NavLink>
          </div>
        </nav>
      )}

      <div className="fringe" aria-hidden="true" />
    </header>
  );
}
