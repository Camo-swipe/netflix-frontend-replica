import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 10);
    }

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navClasses =
    'fixed top-0 left-0 right-0 z-50 transition-colors duration-500 bg-gradient-to-b from-black/90 to-transparent';

  const solidBgClasses =
    'bg-black/95 shadow-lg shadow-black/60 backdrop-blur-md from-black/95 to-black/95';

  const isAuthRoute =
    location.pathname === '/signin' || location.pathname === '/signup';

  if (isAuthRoute) {
    return null;
  }

  return (
    <header className={`${navClasses} ${isScrolled ? solidBgClasses : ''}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        <div className="flex items-center space-x-8">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-extrabold tracking-tight text-netflix-red">
              NETFLIX
            </span>
          </Link>
          <nav className="hidden items-center space-x-4 text-sm font-medium text-gray-200 md:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition-colors hover:text-gray-100 ${
                  isActive ? 'font-semibold text-white' : 'text-gray-300'
                }`
              }
            >
              Home
            </NavLink>
            <button className="cursor-default text-gray-300 transition-colors hover:text-gray-100">
              TV Shows
            </button>
            <button className="cursor-default text-gray-300 transition-colors hover:text-gray-100">
              Movies
            </button>
            <button className="cursor-default text-gray-300 transition-colors hover:text-gray-100">
              New &amp; Popular
            </button>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <button
            type="button"
            className="hidden items-center text-gray-200 transition-colors hover:text-white sm:flex"
          >
            <MagnifyingGlassIcon className="h-5 w-5" />
          </button>

          {isAuthenticated ? (
            <>
              <div className="hidden h-8 w-8 items-center justify-center rounded-full bg-gray-700 text-sm font-semibold text-white md:flex">
                {(user?.fullName || user?.email || 'U')
                  .charAt(0)
                  .toUpperCase()}
              </div>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/signin');
                }}
                className="rounded bg-zinc-800 px-3 py-1.5 text-sm font-semibold text-gray-100 transition hover:bg-zinc-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className="rounded bg-zinc-800 px-3 py-1.5 text-sm font-semibold text-gray-100 transition hover:bg-zinc-700"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="hidden rounded bg-netflix-red px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-red-700 sm:inline-block"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;

