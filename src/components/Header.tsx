import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Destinations', href: '#destinations', hasDropdown: true },
  { label: 'Experiences', href: '#experiences', hasDropdown: true },
  { label: 'About Us', href: '#about', hasDropdown: false },
  { label: 'Blog', href: '#blog', hasDropdown: false },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-glass border-b border-slate-100'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <div className="w-9 h-9 bg-coral rounded-xl flex items-center justify-center shadow-coral">
              <span className="text-white font-display font-bold text-base leading-none">PJ</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className={`font-display font-bold text-lg tracking-tight ${isScrolled ? 'text-navy' : 'text-white'}`}>
                PJ Travel
              </span>
              <span className={`text-[10px] font-sans font-medium tracking-widest uppercase ${isScrolled ? 'text-slate-muted' : 'text-white/70'}`}>
                Explore the World
              </span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className={`flex items-center gap-1 text-sm font-sans font-medium transition-colors duration-200 ${isScrolled ? 'text-navy hover:text-coral' : 'text-white/90 hover:text-white'
                  }`}
                whileHover={{ y: -1 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {link.label}
                {link.hasDropdown && (
                  <ChevronDown size={14} className="opacity-60" />
                )}
              </motion.a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <motion.button
              className={`flex items-center gap-1.5 text-sm font-sans font-medium transition-colors ${isScrolled ? 'text-navy hover:text-coral' : 'text-white/90 hover:text-white'
                }`}
              whileHover={{ scale: 1.02 }}
            >
              <Globe size={15} />
              EN
            </motion.button>

            {/* Botón Sign In - Redirige a /login */}
            <Link to="/login">
              <motion.button
                className={`text-sm font-sans font-medium px-5 py-2.5 rounded-xl border transition-all duration-200 ${isScrolled
                    ? 'border-navy text-navy hover:bg-navy hover:text-white'
                    : 'border-white/50 text-white hover:bg-white/20'
                  }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Sign In
              </motion.button>
            </Link>

            {/* Botón Get Started - Redirige a /register o booking */}
            <Link to="/register">
              <motion.button
                className="text-sm font-sans font-semibold px-5 py-2.5 rounded-xl bg-coral text-white shadow-coral hover:bg-coral-light transition-colors duration-200"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Started
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-navy' : 'text-white'
              }`}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-white border-t border-slate-100 px-6 py-4"
        >
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-left text-navy font-sans font-medium py-2 border-b border-slate-100">
                {link.label}
              </a>
            ))}
            <button className="mt-2 w-full py-3 rounded-xl bg-coral text-white font-sans font-semibold">
              Get Started
            </button>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
