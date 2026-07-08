import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data/services';
import { Service } from '../types';
import * as Icons from 'lucide-react';

interface ServicesSectionProps {
  onBookService: (serviceId: string) => void;
}

// A helper to map icon name strings to Lucide components safely
function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Sparkles className={className} />;
  return <IconComponent className={className} />;
}

export default function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'residential' | 'commercial' | 'specialty'>('all');

  const filteredServices = SERVICES_DATA.filter((service) => {
    if (selectedCategory === 'all') return true;
    return service.category === selectedCategory;
  });

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'residential', name: 'Residential' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'specialty', name: 'Specialty Clean' },
  ];

  return (
    <section id="services" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-500/10 text-[#2EC4B6] text-xs font-bold uppercase tracking-wider"
          >
            <Icons.Sparkles className="w-3.5 h-3.5" />
            <span>Our Cleaning Arsenal</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            Exceptional Services, Spotless Results
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 dark:text-gray-400 text-base sm:text-lg"
          >
            Explore our curated range of cleaning services. Select any service to book instantly or configure your custom clean layout.
          </motion.p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id as any)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all relative cursor-pointer ${
                selectedCategory === category.id
                  ? 'text-white'
                  : 'bg-gray-50 dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <span className="relative z-10">{category.name}</span>
              {selectedCategory === category.id && (
                <motion.div
                  layoutId="activeCategoryBg"
                  className="absolute inset-0 bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] rounded-full"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Services Grid with Animations */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={service.id}
                className="group relative bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-teal-500/30 dark:hover:border-teal-500/30 shadow-sm hover:shadow-xl transition-all hover:translate-y-[-4px]"
              >
                {/* Background Sparkle Effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-50/20 to-sky-50/20 dark:from-teal-950/5 dark:to-sky-950/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="space-y-4 relative z-10 flex flex-col h-full justify-between">
                  <div>
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-[#2EC4B6] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#2EC4B6] group-hover:text-white transition-all duration-300">
                      <ServiceIcon name={service.icon} className="w-6 h-6" />
                    </div>

                    {/* Title & Category */}
                    <div className="mt-4 space-y-1.5">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#2EC4B6] transition-colors">
                          {service.name}
                        </h3>
                      </div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        {service.category}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="pt-6 mt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-gray-400 block">Starting at</span>
                      <span className="text-lg font-extrabold text-[#2EC4B6]">${service.startingPrice}</span>
                    </div>

                    <button
                      id={`service-book-${service.id}`}
                      onClick={() => onBookService(service.id)}
                      className="bg-gray-50 dark:bg-gray-800 hover:bg-gradient-to-r hover:from-[#2EC4B6] hover:to-[#00A8E8] text-gray-800 dark:text-white hover:text-white text-xs font-bold px-4 py-2.5 rounded-xl border border-gray-200/50 dark:border-gray-700 hover:border-transparent transition-all cursor-pointer flex items-center gap-1"
                    >
                      <span>Book Now</span>
                      <Icons.ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
