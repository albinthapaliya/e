import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Force header to be "scrolled" style (visible bg) if not on home page, or if scrolled
  const isHome = location.pathname === '/';
  const showBackground = isScrolled || !isHome;

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${showBackground ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <Leaf className={`h-8 w-8 ${showBackground ? 'text-nepal-sage' : 'text-nepal-gold'} transition-colors duration-300`} />
          <div className="flex flex-col">
            <span className={`font-serif text-xl tracking-widest font-bold ${showBackground ? 'text-nepal-dark' : 'text-white'
              }`}>
              THAPALIYA
            </span>
            <span className={`text-[0.6rem] uppercase tracking-[0.3em] ${showBackground ? 'text-gray-600' : 'text-gray-200'
              }`}>
              Export & Import
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8">
          {NAV_ITEMS.map((item) => (
            item.href.startsWith('#') ? (
              <a
                key={item.label}
                href={isHome ? item.href : `/${item.href}`}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-nepal-gold ${showBackground ? 'text-gray-800' : 'text-white'
                  }`}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-nepal-gold ${showBackground ? 'text-gray-800' : 'text-white'
                  }`}
              >
                {item.label}
              </Link>
            )
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={showBackground ? 'text-gray-800' : 'text-white'} />
          ) : (
            <Menu className={showBackground ? 'text-gray-800' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-6 px-6 flex flex-col gap-4 border-t">
          {NAV_ITEMS.map((item) => (
            item.href.startsWith('#') ? (
              <a
                key={item.label}
                href={isHome ? item.href : `/${item.href}`}
                className="text-gray-800 text-lg font-serif"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="text-gray-800 text-lg font-serif"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            )
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;