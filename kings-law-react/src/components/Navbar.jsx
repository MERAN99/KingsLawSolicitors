import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/insights', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const linkClasses = ({ isActive }) =>
    isActive
      ? 'text-amber-700 dark:text-amber-500 font-semibold border-b border-amber-700 dark:border-amber-500 pb-1'
      : 'text-slate-600 dark:text-slate-400 hover:text-amber-700 dark:hover:text-amber-500 transition-colors duration-300';

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl shadow-sm dark:shadow-none transition-colors duration-300">
        <div className="flex justify-between items-center w-full px-6 sm:px-8 py-5 sm:py-6 max-w-7xl mx-auto">
          {/* Logo */}
          <Link to="/" className="text-lg sm:text-xl font-headline tracking-tight text-slate-900 dark:text-slate-100">
            Kings Law Solicitors
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map(link => (
              <NavLink key={link.to} to={link.to} className={linkClasses} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right side: theme toggle + CTA + hamburger */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-amber-700 dark:hover:text-amber-500 transition-colors"
              aria-label="Toggle dark mode"
            >
              <span className="material-symbols-outlined text-xl">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* CTA */}
            <Link
              to="/contact"
              className="hidden sm:inline-block bg-primary dark:bg-white text-on-primary dark:text-slate-900 px-5 sm:px-6 py-2.5 text-sm font-medium tracking-wide transition-all hover:bg-secondary-container hover:text-on-secondary-container dark:hover:bg-amber-100"
            >
              Book Consultation
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-900 dark:text-slate-100"
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay and drawer */}
      <div className={`fixed inset-0 z-[100] lg:hidden transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/40" 
          onClick={() => setMobileOpen(false)} 
        />
        
        {/* Drawer */}
        <div 
          className={`absolute right-0 top-0 h-full w-72 bg-white dark:bg-slate-900 shadow-2xl p-8 flex flex-col transition-transform duration-300 transform ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex justify-between items-center mb-10">
            <span className="font-headline text-lg text-slate-900 dark:text-slate-100">Menu</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">close</span>
            </button>
          </div>
          <nav className="flex flex-col space-y-6">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-lg ${isActive ? 'text-amber-700 dark:text-amber-500 font-semibold' : 'text-slate-600 dark:text-slate-400 hover:text-amber-700'} transition-colors`
                }
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto">
            <Link
              to="/contact"
              className="block w-full bg-primary dark:bg-white text-on-primary dark:text-slate-900 px-6 py-3 text-center text-sm font-medium tracking-wide hover:bg-secondary-container hover:text-on-secondary-container dark:hover:bg-amber-100 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
