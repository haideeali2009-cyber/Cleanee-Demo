import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonials';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startSlider = () => {
    stopSlider();
    timerRef.current = setInterval(() => {
      handleNext();
    }, 5000);
  };

  const stopSlider = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startSlider();
    return () => stopSlider();
  }, [index]);

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const currentTestimonial = TESTIMONIALS_DATA[index];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
      {/* Decorative Blur Overlays */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-500/10 text-[#2EC4B6] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Customer Testimonials</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Loved By Over 5,000+ Clients
          </h2>
          
          <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg">
            Do not just take our word for it. Read what our residential and commercial clients have to say about the Cleanee sparkle.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="max-w-4xl mx-auto relative px-4"
          onMouseEnter={stopSlider}
          onMouseLeave={startSlider}
        >
          <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 sm:p-14 border border-gray-100 dark:border-gray-800 shadow-xl min-h-[320px] flex flex-col justify-between relative overflow-hidden">
            {/* Elegant Quote Icon Overlay */}
            <Quote className="absolute top-8 right-8 w-24 h-24 text-teal-500/[0.05] dark:text-teal-400/[0.03] pointer-events-none" />

            {/* Testimonial slider body */}
            <div className="relative h-full flex flex-col justify-between">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentTestimonial.id}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="space-y-6"
                >
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-200 italic leading-relaxed font-normal">
                    "{currentTestimonial.comment}"
                  </p>

                  {/* Client Metadata */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-800/60">
                    <img
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-850 shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-base">
                        {currentTestimonial.name}
                      </h4>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                        {currentTestimonial.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Left/Right Button Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-teal-500 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-all cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slide dots indicator */}
            <div className="flex gap-2">
              {TESTIMONIALS_DATA.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    index === i ? 'w-6 bg-[#2EC4B6]' : 'w-2 bg-gray-200 dark:bg-gray-800'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-teal-500 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-all cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
