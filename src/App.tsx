import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, ArrowUp, PhoneCall, HelpCircle } from 'lucide-react';

// Modular Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import Stats from './components/Stats';
import BookingSystem from './components/BookingSystem';
import Pricing from './components/Pricing';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedService, setPreselectedService] = useState('residential');
  const [chatOpen, setChatOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Initial Theme Check & Loading Delay
  useEffect(() => {
    // Check local storage or system preferences
    const savedTheme = localStorage.getItem('cleanee-theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(prefersDark);
      if (prefersDark) {
        document.documentElement.classList.add('dark');
      }
    }

    // Elegant loading delay to simulate assets hydration
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  // Theme Toggle Handler
  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('cleanee-theme', next ? 'dark' : 'light');
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  // Scroll spy & Back-to-top tracker
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top button visibility
      setShowBackToTop(window.scrollY > 500);

      // Section detection
      const sections = ['home', 'services', 'why-us', 'booking', 'pricing', 'gallery', 'testimonials', 'process', 'faqs', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to anchor utility
  const scrollToAnchor = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const offset = 80; // height of sticky header
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleBookService = (serviceId: string) => {
    setPreselectedService(serviceId);
    scrollToAnchor('#booking');
  };

  const handleSelectPlan = (planName: string) => {
    let serviceId = 'residential';
    if (planName.toLowerCase().includes('deep')) {
      serviceId = 'deep';
    } else if (planName.toLowerCase().includes('commercial')) {
      serviceId = 'commercial';
    } else if (planName.toLowerCase().includes('basic')) {
      serviceId = 'residential';
    }
    setPreselectedService(serviceId);
    scrollToAnchor('#booking');
  };

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        /* PREMIUM BRANDED LOADING SCREEN */
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 bg-white dark:bg-gray-950 flex flex-col items-center justify-center space-y-6"
        >
          {/* Pulsing halo gradient ring */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-24 h-24 bg-[#2EC4B6]/20 rounded-full blur-xl animate-ping" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
              className="w-20 h-20 rounded-full border-4 border-teal-500/10 border-t-[#2EC4B6] border-b-[#00A8E8]"
            />
            {/* Sparkle icon at center */}
            <div className="absolute w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2EC4B6] to-[#00A8E8] flex items-center justify-center text-white shadow-lg">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
          </div>

          {/* Logo Name & Slogan */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
              Cleanee<span className="text-[#2EC4B6]">.</span>
            </h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest animate-pulse">
              Making your space shine
            </p>
          </div>
        </motion.div>
      ) : (
        /* CORE SITE CONTAINER */
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans antialiased scroll-smooth selection:bg-[#2EC4B6]/20 selection:text-[#2EC4B6]"
        >
          {/* Header Sticky Navigation */}
          <Navbar
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
            onBookNowClick={() => scrollToAnchor('#booking')}
            activeSection={activeSection}
          />

          {/* Main Sections flow */}
          <main className="relative">
            <Hero
              onBookClick={() => scrollToAnchor('#booking')}
              onEstimateClick={() => scrollToAnchor('#booking')}
            />

            <ServicesSection onBookService={handleBookService} />

            <WhyChooseUs />

            <Stats />

            <BookingSystem preselectedServiceId={preselectedService} />

            <Pricing onSelectPlan={handleSelectPlan} />

            <BeforeAfter />

            <Testimonials />

            <Process />

            <FAQSection />

            <ContactSection onOpenChat={() => setChatOpen(true)} />
          </main>

          {/* Branded Footer */}
          <Footer />

          {/* Sticky Interactive Chatbot */}
          <Chatbot
            isOpen={chatOpen}
            onClose={() => setChatOpen(false)}
            onOpen={() => setChatOpen(true)}
          />

          {/* FLOATING ACTION UTILITIES (Shortcuts) */}
          <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
            {/* Sticky WhatsApp Contact Button */}
            <motion.a
              href="https://wa.me/18005552532"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform hover:shadow-emerald-500/20"
              aria-label="Chat on WhatsApp"
            >
              <PhoneCall className="w-5 h-5" />
            </motion.a>

            {/* Quick Floating Book Now indicator */}
            <motion.button
              onClick={() => scrollToAnchor('#booking')}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-12 h-12 rounded-full bg-[#2EC4B6] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform hover:shadow-teal-500/20 cursor-pointer"
              aria-label="Instant booking form shortcut"
            >
              <Calendar className="w-5 h-5 animate-pulse" />
            </motion.button>
          </div>

          {/* Back to Top Button (Bottom right, offset from Chatbot launcher) */}
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-24 right-6 z-40 w-11 h-11 rounded-full bg-white dark:bg-gray-900 text-[#2EC4B6] border border-gray-150 dark:border-gray-800 flex items-center justify-center shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                aria-label="Back to top"
              >
                <ArrowUp className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
