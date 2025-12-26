
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAVIGATION } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`transition-all duration-500 rounded-3xl px-6 py-3 flex justify-between items-center ${scrolled ? 'glass shadow-2xl scale-[1.02]' : 'bg-transparent'}`}>
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div 
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="p-2.5 bg-primary/20 rounded-2xl group-hover:bg-primary/30 transition-all border border-primary/20"
            >
              <Zap size={22} className="text-primary fill-primary/20" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white leading-none">Hasan <span className="text-primary">Mahmud</span></span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-secondary font-black mt-1">PhD • Innovation Lead</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {NAVIGATION.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="relative px-5 py-2 text-sm font-bold transition-all group"
              >
                <span className={`relative z-10 transition-colors ${location.pathname === item.path ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                  {item.label}
                </span>
                {location.pathname === item.path && (
                  <motion.div 
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/5 rounded-xl border border-white/10"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                  />
                )}
              </Link>
            ))}
            <div className="w-6" />
            <Link to="/contact" className="px-7 py-3 bg-primary text-surface rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_25px_rgba(0,163,255,0.4)]">
              Collaborate
            </Link>
          </div>

          {/* Mobile Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2 hover:bg-white/5 rounded-xl transition-colors">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="md:hidden absolute top-full left-0 w-full px-6 pt-4"
          >
            <div className="glass rounded-[2.5rem] p-8 shadow-2xl space-y-6">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-2xl font-black transition-colors ${location.pathname === item.path ? 'text-primary' : 'text-slate-400'}`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/10">
                <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-center py-5 bg-primary text-surface rounded-2xl font-black text-lg">
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
