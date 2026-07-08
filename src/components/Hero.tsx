import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';
import heroBg from '../assets/images/cleanee_hero_bg_1783526225560.jpg';

interface HeroProps {
  onBookClick: () => void;
  onEstimateClick: () => void;
}

export default function Hero({ onBookClick, onEstimateClick }: HeroProps) {
  // Sparkle details for animated effects
  const sparkles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 80 + 10}%`,
    left: `${Math.random() * 80 + 10}%`,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2,
    scale: Math.random() * 0.6 + 0.4,
  }));

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 bg-slate-50 dark:bg-gray-950"
    >
      {/* Background Image with Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Modern Clean Home"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.88] dark:brightness-[0.4] transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        {/* Modern high-contrast color overlays */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white via-white/80 to-transparent dark:from-gray-950 dark:via-gray-950/80 dark:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-500/10 via-transparent to-white dark:to-gray-950" />
      </div>

      {/* Floating Animated Sparkles */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 0.8, 0], 
              scale: [0, sparkle.scale, 0],
              y: [-10, -50, -10]
            }}
            transition={{
              duration: sparkle.duration,
              repeat: Infinity,
              delay: sparkle.delay,
              ease: "easeInOut"
            }}
            className="absolute text-yellow-400 dark:text-teal-300 drop-shadow-[0_0_10px_rgba(254,240,138,0.8)]"
            style={{
              top: sparkle.top,
              left: sparkle.left,
            }}
          >
            <Sparkles className="w-5 h-5 fill-yellow-300 dark:fill-teal-300" />
          </motion.div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full text-center">
        <div className="space-y-8 flex flex-col items-center">
          {/* Promo Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-[#2EC4B6] text-xs font-semibold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Certified Safe & Spotless</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white leading-[1.1] text-center"
          >
            Professional Cleaning <br className="hidden sm:inline" />
            Services That Make <br />
            <span className="bg-gradient-to-r from-[#2EC4B6] via-[#00A8E8] to-[#7EE081] bg-clip-text text-transparent">
              Every Space Shine.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal text-center"
          >
            From homes to offices, move-in/move-out cleaning, Airbnb turnovers, deep cleaning, carpet cleaning, window cleaning, post-construction cleanup, and commercial maintenance—we deliver spotless results every single time.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-book-btn"
              onClick={onBookClick}
              className="w-full sm:w-auto bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] hover:opacity-95 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-teal-500/20 active:scale-95 hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              <Calendar className="w-5 h-5" />
              <span>Book a Cleaning</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-quote-btn"
              onClick={onEstimateClick}
              className="w-full sm:w-auto bg-white/95 dark:bg-gray-900/95 text-gray-800 dark:text-white font-semibold px-8 py-4 rounded-2xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <span>Get Real-Time Price</span>
            </button>
          </motion.div>

          {/* Micro Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-6 border-t border-gray-200/50 dark:border-gray-800/50 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-[#2EC4B6] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200">Fully Insured</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">Up to $2M Policy</p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/40 flex items-center justify-center text-[#00A8E8] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200">Same-Day</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">Quick Availability</p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-[#7EE081] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200">Top Rated</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">99% Satisfied</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
