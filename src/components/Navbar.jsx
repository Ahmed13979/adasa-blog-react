import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import blogData from '../data/posts.json';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { siteInfo } = blogData;

  const navLinks = [
    { to: '/', label: 'الرئيسية', end: true },
    { to: '/blog', label: 'المدونة', end: false },
    { to: '/about', label: 'من نحن', end: true },
  ];

  const handleQuickSearch = () => {
    setMobileMenuOpen(false);
    navigate('/blog?focus=search');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-12 h-12 flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 60 60"
              className="w-12 h-12 text-[#f09e24] drop-shadow-[0_2px_10px_rgba(245,158,11,0.18)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M 41.35 52.28 A 25.0 25.0 0 1 1 52.28 41.35 Q 52.8 45.2 54.4 52.2 Q 54.8 54.0 53.0 53.6 Q 45.8 52.0 41.35 52.28 Z M 50.60 30.00 A 20.6 20.6 0 1 0 9.40 30.00 A 20.6 20.6 0 1 0 50.60 30.00 Z"
                fill="currentColor"
              />
              <g className="origin-[30px_30px] group-hover:rotate-45 transition-transform duration-500 ease-out">
                <circle
                  cx="30"
                  cy="30"
                  r="17.6"
                  stroke="currentColor"
                  strokeWidth="1.65"
                />
                <path d="M 30.00 25.40 Q 38.40 25.40 46.08 22.84" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" fill="none" />
                <path d="M 33.98 27.70 Q 38.18 34.97 44.24 40.35" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" fill="none" />
                <path d="M 33.98 32.30 Q 29.78 39.57 28.16 47.50" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" fill="none" />
                <path d="M 30.00 34.60 Q 21.60 34.60 13.92 37.16" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" fill="none" />
                <path d="M 26.02 32.30 Q 21.82 25.03 15.76 19.65" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" fill="none" />
                <path d="M 26.02 27.70 Q 30.22 20.43 31.84 12.50" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" fill="none" />
                <circle cx="30" cy="30" r="4.6" fill="currentColor" />
              </g>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-white tracking-tight leading-none">
              {siteInfo.name}
            </span>
            <span className="text-[11px] font-medium text-[#f09e24] mt-1">
              {siteInfo.tagline}
            </span>
          </div>
        </Link>

        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-1 bg-[#141414] border border-neutral-800/90 rounded-full p-1.5"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-l from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/25'
                    : 'text-neutral-400 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleQuickSearch}
            aria-label="البحث في المقالات"
            className="w-10 h-10 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>
          <Link
            to="/blog"
            className="bg-gradient-to-l from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-bold px-6 py-2.5 rounded-full shadow-lg shadow-orange-500/20 transition-all hover:scale-[1.02]"
          >
            ابدأ القراءة
          </Link>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={handleQuickSearch}
            aria-label="بحث"
            className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-900"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="القائمة"
            className="p-2 rounded-xl bg-[#141414] border border-neutral-800 text-neutral-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#111111] border-b border-neutral-800 px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-orange-500 text-white'
                    : 'text-neutral-300 hover:bg-neutral-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center mt-3 bg-gradient-to-l from-orange-500 to-orange-600 text-white text-sm font-bold py-3 rounded-xl"
          >
            ابدأ القراءة
          </Link>
        </div>
      )}
    </header>
  );
}
