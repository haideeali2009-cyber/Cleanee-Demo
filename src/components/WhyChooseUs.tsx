import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Leaf, Tag, UserCheck, Headphones, Zap, CheckCircle, Award, Calendar, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      title: 'Trusted Professionals',
      description: 'Our experienced staff is meticulously trained and dedicated to executing high-standard cleanups.',
      icon: ShieldCheck,
      color: 'bg-teal-500/10 text-[#2EC4B6]',
    },
    {
      title: 'Eco-Friendly Products',
      description: 'Certified biodegradable, pet-safe, and green cleaning solutions for a healthy, toxin-free home.',
      icon: Leaf,
      color: 'bg-emerald-500/10 text-emerald-500',
    },
    {
      title: 'Affordable Pricing',
      description: 'Highly competitive and transparent pricing with absolute clarity and absolutely zero hidden fees.',
      icon: Tag,
      color: 'bg-blue-500/10 text-blue-500',
    },
    {
      title: 'Background Checked',
      description: '100% of our staff undergo comprehensive state-wide background checks and reference validations.',
      icon: UserCheck,
      color: 'bg-indigo-500/10 text-indigo-500',
    },
    {
      title: '24/7 Customer Support',
      description: 'Our helpful, lightning-fast client services team is ready to assist you any hour of the day.',
      icon: Headphones,
      color: 'bg-purple-500/10 text-purple-500',
    },
    {
      title: 'Same-Day Service',
      description: 'Urgent cleanup requests? We offer same-day emergency cleanings to make it pristine right away.',
      icon: Zap,
      color: 'bg-amber-500/10 text-amber-500',
    },
    {
      title: '100% Satisfaction',
      description: 'Not fully happy with our cleaning? Let us know within 24 hours, and we will reclean it for free!',
      icon: CheckCircle,
      color: 'bg-[#7EE081]/10 text-[#7EE081]',
    },
    {
      title: 'Fully Insured & Bonded',
      description: 'Comprehensive general liability insurance coverage protects your belongings completely.',
      icon: Award,
      color: 'bg-sky-500/10 text-[#00A8E8]',
    },
    {
      title: 'Flexible Scheduling',
      description: 'Whether it is weekly, bi-weekly, monthly, or a single cleanup, book at your exact convenience.',
      icon: Calendar,
      color: 'bg-rose-500/10 text-rose-500',
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-gray-50 dark:bg-gray-900/40 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#00A8E8]/10 text-[#00A8E8] text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Cleanee Standard</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            Why Smart Property Owners Choose Us
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 dark:text-gray-400 text-base sm:text-lg"
          >
            We go beyond standard wiping. We have re-engineered the cleaning experience to deliver absolute confidence, speed, and safety.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-teal-500/20 dark:hover:border-teal-500/20 transition-all hover:translate-y-[-4px]"
              >
                <div className="space-y-4">
                  {/* Icon Container */}
                  <div className={`w-12 h-12 rounded-2xl ${feature.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Text Details */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
