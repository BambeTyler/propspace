import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navLinkClasses = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? 'text-clay-600' : 'text-ink-600 hover:text-ink-900'
  }`;

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-ink-100 bg-canvas/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-ink-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-ink-800 text-clay-300">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M12 2.5L21 10v11h-6v-7H9v7H3V10l9-7.5z" />
            </svg>
          </span>
          PropSpace
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={navLinkClasses} end>
            Browse
          </NavLink>
          {isAuthenticated && (
            <>
              <NavLink to="/dashboard" className={navLinkClasses}>
                My Listings
              </NavLink>
              <NavLink to="/listings/new" className={navLinkClasses}>
                Add Listing
              </NavLink>
              <NavLink to="/account" className={navLinkClasses}>
                Account
              </NavLink>
            </>
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-ink-400">Hi, {user?.username}</span>
              <button
                onClick={handleLogout}
                className="rounded-md border border-ink-200 px-3 py-1.5 text-sm font-medium text-ink-800 hover:bg-ink-100"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-ink-800 hover:text-ink-900">
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-clay-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-clay-700"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-md border border-ink-200 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
            <path strokeLinecap="round" d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-3 border-t border-ink-100 px-5 py-4 md:hidden">
          <NavLink to="/" className={navLinkClasses} end onClick={() => setMenuOpen(false)}>
            Browse
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className={navLinkClasses} onClick={() => setMenuOpen(false)}>
                My Listings
              </NavLink>
              <NavLink to="/listings/new" className={navLinkClasses} onClick={() => setMenuOpen(false)}>
                Add Listing
              </NavLink>
              <NavLink to="/account" className={navLinkClasses} onClick={() => setMenuOpen(false)}>
                Account
              </NavLink>
              <button onClick={handleLogout} className="text-left text-sm font-medium text-ink-800">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-ink-800" onClick={() => setMenuOpen(false)}>
                Log in
              </Link>
              <Link
                to="/register"
                className="text-sm font-semibold text-clay-600"
                onClick={() => setMenuOpen(false)}
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
