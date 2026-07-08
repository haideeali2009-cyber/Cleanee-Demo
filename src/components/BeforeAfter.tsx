import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Maximize2, MoveRight } from 'lucide-react';
import kitchenBefore from '../assets/images/kitchen_before_1783526254161.jpg';
import kitchenAfter from '../assets/images/kitchen_after_1783526270778.jpg';

const EXAMPLES = [
  {
    id: 'kitchen',
    title: 'Gourmet Kitchen Counter',
    subtitle: 'Stove degreasing, backsplash restoration, and stainless sink polishing.',
    before: kitchenBefore,
    after: kitchenAfter
  },
  {
    id: 'living',
    title: 'Premium Hardwood Refinish',
    subtitle: 'Deep dirt extraction, waxing, and ultra-high gloss mechanical buffing.',
    before: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=800',
    after: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800'
  }
];

export default function BeforeAfter() {
  const [activeId, setActiveId] = useState('kitchen');
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeExample = EXAMPLES.find(ex => ex.id === activeId) || EXAMPLES[0];

  const handleSliderMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    let clientX = 0;

    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }

    const relativeX = clientX - rect.left;
    let percentage = (relativeX / rect.width) * 100;

    // Constrain within [0, 100]
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;

    setSliderPosition(percentage);
  };

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="gallery" className="py-24 bg-gray-50 dark:bg-gray-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-500/10 text-[#2EC4B6] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Clean Showcase</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            See the Cleanee Transformation
          </h2>
          
          <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg">
            Drag the slider divider left and right to inspect the dramatic visual transformation our team delivers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left details panel */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Compare Our Clean</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                We do not just tidy up; we renew the spaces we clean. Inspect the pristine detailing around grout lines, metal finishes, baseboards, and corner edges.
              </p>
            </div>

            {/* Selection buttons */}
            <div className="space-y-3">
              {EXAMPLES.map((example) => (
                <button
                  key={example.id}
                  onClick={() => setActiveId(example.id)}
                  className={`p-4 rounded-2xl border text-left w-full transition-all flex items-start gap-3.5 cursor-pointer ${
                    activeId === example.id
                      ? 'bg-white dark:bg-gray-900 border-[#2EC4B6] shadow-md ring-1 ring-[#2EC4B6]'
                      : 'border-transparent bg-transparent hover:bg-white/50 dark:hover:bg-gray-900/30'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    activeId === example.id ? 'bg-[#2EC4B6] text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                  }`}>
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-sm text-gray-900 dark:text-white">{example.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{example.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Instruction tooltip */}
            <div className="p-4 bg-teal-500/5 rounded-2xl border border-teal-500/10 flex items-center gap-3">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2EC4B6] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2EC4B6]"></span>
              </span>
              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-1">
                <span>Drag the vertical line below on the image</span>
                <MoveRight className="w-3.5 h-3.5" />
              </p>
            </div>
          </div>

          {/* Right interactive slider panel */}
          <div className="lg:col-span-7 flex justify-center">
            <div 
              ref={containerRef}
              className="relative w-full max-w-[580px] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800 select-none cursor-ew-resize group"
              onMouseMove={handleSliderMove}
              onTouchMove={handleSliderMove}
            >
              {/* After image (Always visible at background) */}
              <img
                src={activeExample.after}
                alt="After Cleanee cleaning"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute right-4 bottom-4 px-3 py-1.5 bg-emerald-500/90 text-white font-black text-[10px] uppercase rounded-lg tracking-wider backdrop-blur-sm z-20">
                After
              </div>

              {/* Before image (Covered and clipped) */}
              <div 
                className="absolute inset-0 pointer-events-none overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeExample.before}
                  alt="Before cleaning"
                  // Ensure width is locked to the container size so there is no distortion
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  style={{ width: containerRef.current?.getBoundingClientRect().width }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute left-4 bottom-4 px-3 py-1.5 bg-amber-500/95 text-white font-black text-[10px] uppercase rounded-lg tracking-wider backdrop-blur-sm z-20">
                Before
              </div>

              {/* Slider Divider Bar */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-30 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Circular slider grip */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border border-teal-500">
                  <div className="flex gap-0.5 items-center justify-center text-teal-600">
                    <span className="font-extrabold text-[10px]">&larr;</span>
                    <span className="font-extrabold text-[10px]">&rarr;</span>
                  </div>
                </div>
              </div>

              {/* Invisible accessibility slider control overlay */}
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderPosition}
                onChange={handleRangeChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
                aria-label="Before and after image comparison slider"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
