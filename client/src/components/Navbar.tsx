import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useSession } from '../state/session';

const LINKS = [
  { to: '/browse', label: 'Home' },
  { to: '/browse/series', label: 'TV Shows' },
  { to: '/browse/movies', label: 'Movies' },
  { to: '/browse/new', label: 'New & Popular' },
  { to: '/browse/my-list', label: 'My List' },
];

export function Navbar() {
  const { profile, logout, selectProfile } = useSession();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setQuery(params.get('q') ?? '');
  }, [params]);

  const onSearch = (value: string) => {
    setQuery(value);
    if (value.trim()) navigate(`/search?q=${encodeURIComponent(value.trim())}`, { replace: true });
    else navigate('/browse', { replace: true });
  };

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <Link to="/browse" className="brand">
        Nextflix
      </Link>
      <div className="nav-links">
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === '/browse'}>
            {link.label}
          </NavLink>
        ))}
      </div>
      <div className="nav-right">
        <label className="nav-search">
          <span aria-hidden>🔍</span>
          <input
            type="search"
            value={query}
            placeholder="Titles, people, genres"
            aria-label="Search"
            onChange={(event) => onSearch(event.target.value)}
          />
        </label>
        <div className="nav-menu">
          <button
            type="button"
            className={`nav-avatar ${profile?.avatar ?? 'red'}`}
            style={{ border: 'none' }}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Account menu"
          >
            {profile?.name.charAt(0).toUpperCase()}
          </button>
          {menuOpen && (
            <div className="nav-dropdown" onMouseLeave={() => setMenuOpen(false)}>
              <button
                type="button"
                onClick={() => {
                  selectProfile(null);
                  navigate('/profiles');
                }}
              >
                Switch Profile
              </button>
              <button type="button" onClick={() => navigate('/browse/my-list')}>
                My List
              </button>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
              >
                Sign out of Nextflix
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
