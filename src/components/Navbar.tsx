import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Menu, X, Moon, Sun, Phone } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onBookNowClick: () => void;
  activeSection: string;
}

export default function Navbar({ darkMode, toggleDarkMode, onBookNowClick, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Why Cleanee', href: '#why-us' },
    { name: 'Book Clean', href: '#booking' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Process', href: '#process' },
    { name: 'FAQs', href: '#faqs' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#2EC4B6] via-[#00A8E8] to-[#7EE081] z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-md shadow-md border-b border-gray-100 dark:border-gray-900 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2EC4B6] to-[#00A8E8] flex items-center justify-center text-white shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Cleanee<span className="text-[#2EC4B6]">.</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all relative ${
                      isActive
                        ? 'text-[#2EC4B6] dark:text-[#2EC4B6]'
                        : 'text-gray-600 dark:text-gray-300 hover:text-[#2EC4B6] dark:hover:text-[#2EC4B6] hover:bg-gray-50 dark:hover:bg-gray-900'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#2EC4B6] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Phone Line */}
              <a 
                href="tel:+18005552532" 
                className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#2EC4B6] dark:hover:text-[#2EC4B6] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#2EC4B6]" />
                <span>1-800-CLEANEE</span>
              </a>

              {/* Theme Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-[#00A8E8]" />}
              </button>

              {/* CTA */}
              <button
                id="navbar-book-btn"
                onClick={onBookNowClick}
                className="bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] hover:opacity-95 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md shadow-teal-500/10 hover:shadow-lg hover:shadow-teal-500/20 active:scale-95 transition-all cursor-pointer"
              >
                Book Now
              </button>
            </div>

            {/* Mobile Actions Header Row (For tablet screens) */}
            <div className="flex xl:hidden items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-[#00A8E8]" />}
              </button>

              <button
                id="navbar-book-btn-mobile-shortcut"
                onClick={onBookNowClick}
                className="hidden sm:block bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] text-white font-semibold text-xs px-4 py-2 rounded-lg"
              >
                Book Now
              </button>

              <button
                id="navbar-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu, show/hide based on menu state. */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="xl:hidden border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950 px-4 pt-4 pb-6 shadow-xl space-y-2"
            >
              <div className="grid grid-cols-2 gap-2 pb-4">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-teal-50 dark:bg-teal-950/30 text-[#2EC4B6]'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900'
                      }`}
                    >
                      {item.name}
                    </a>
                  );
                })}
              </div>

              <div className="border-t border-gray-100 dark:border-gray-900 pt-4 flex flex-col gap-3">
                <a 
                  href="tel:+18005552532" 
                  className="flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 rounded-xl"
                >
                  <Phone className="w-4 h-4 text-[#2EC4B6]" />
                  <span>1-800-CLEANEE</span>
                </a>
                <button
                  id="navbar-book-btn-mobile"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookNowClick();
                  }}
                  className="w-full bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] text-white font-bold py-3 rounded-xl shadow-lg shadow-teal-500/15"
                >
                  Book Online Now
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
