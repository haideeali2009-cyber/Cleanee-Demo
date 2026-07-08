import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, CalendarCheck, FileCheck, Truck, Droplet, HeartHandshake } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      step: '01',
      title: 'Book Online',
      description: 'Select your service details, customize your pricing, and choose your window in under 60 seconds.',
      icon: CalendarCheck,
      color: 'from-[#2EC4B6] to-[#00A8E8]'
    },
    {
      step: '02',
      title: 'We Confirm',
      description: 'We instantly cross-reference our staff schedule and email you a direct booking receipt and checklist.',
      icon: FileCheck,
      color: 'from-[#00A8E8] to-[#7EE081]'
    },
    {
      step: '03',
      title: 'Pros Arrive',
      description: 'Our top-tier, background-checked cleaners arrive right on time with professional-grade eco equipment.',
      icon: Truck,
      color: 'from-[#7EE081] to-[#2EC4B6]'
    },
    {
      step: '04',
      title: 'Spotless Cleaning',
      description: 'We execute a deep-detail cleaning, working systematically through every corner to make it shine.',
      icon: Droplet,
      color: 'from-[#2EC4B6] to-[#00A8E8]'
    },
    {
      step: '05',
      title: 'Satisfaction',
      description: 'Review our spotless work! We guarantee your complete happiness, or we will reclean it for free.',
      icon: HeartHandshake,
      color: 'from-[#00A8E8] to-[#7EE081]'
    }
  ];

  return (
    <section id="process" className="py-24 bg-[#F7F9FB] dark:bg-gray-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-500/10 text-[#2EC4B6] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Workflow Timeline</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Our Spotless Five-Step Process
          </h2>
          
          <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg">
            We have engineered our business for absolute speed, reliability, and precision. Here is how we ensure your space shines.
          </p>
        </div>

        {/* Timeline Path Grid */}
        <div className="relative">
          {/* Connector line for desktop */}
          <div className="absolute top-[52px] left-10 right-10 h-0.5 bg-gray-200 dark:bg-gray-800 hidden xl:block z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-12 xl:gap-6 relative z-10">
            {steps.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="space-y-4 text-center xl:text-left flex flex-col items-center xl:items-start group"
                >
                  {/* Step Marker Icon Bubble */}
                  <div className="relative flex items-center justify-center">
                    {/* Circle badge background */}
                    <div className={`w-24 h-24 rounded-3xl bg-gradient-to-tr ${item.color} p-0.5 shadow-xl transition-all duration-300 group-hover:scale-110`}>
                      <div className="w-full h-full bg-white dark:bg-gray-900 rounded-[22px] flex items-center justify-center text-gray-700 dark:text-gray-300 group-hover:bg-transparent group-hover:text-white transition-colors">
                        <IconComponent className="w-9 h-9" />
                      </div>
                    </div>

                    {/* Numerical overlay badge */}
                    <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#2EC4B6] text-white font-extrabold text-xs flex items-center justify-center shadow-md">
                      {item.step}
                    </span>
                  </div>

                  {/* Text Details */}
                  <div className="space-y-2 text-center xl:text-left">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-[#2EC4B6] transition-colors pt-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-[240px]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
