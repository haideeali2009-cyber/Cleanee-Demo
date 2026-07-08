import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, ClipboardCheck, Heart, Headphones, Shield } from 'lucide-react';

interface StatItem {
  id: string;
  label: string;
  target: number;
  suffix: string;
  icon: React.ComponentType<any>;
  color: string;
}

export default function Stats() {
  const statsData: StatItem[] = [
    { id: 'clients', label: 'Happy Clients', target: 5000, suffix: '+', icon: Users, color: 'text-teal-500 bg-teal-500/10' },
    { id: 'jobs', label: 'Jobs Completed', target: 20000, suffix: '+', icon: ClipboardCheck, color: 'text-sky-500 bg-sky-500/10' },
    { id: 'satisfaction', label: 'Satisfaction Rate', target: 99, suffix: '%', icon: Heart, color: 'text-emerald-500 bg-emerald-500/10' },
    { id: 'support', label: 'Support Response', target: 24, suffix: '/7', icon: Headphones, color: 'text-purple-500 bg-purple-500/10' },
    { id: 'cleaners', label: 'Pro Cleaners', target: 150, suffix: '+', icon: Shield, color: 'text-amber-500 bg-amber-500/10' },
  ];

  // Counter states
  const [counts, setCounts] = useState<{ [key: string]: number }>({
    clients: 0,
    jobs: 0,
    satisfaction: 0,
    support: 0,
    cleaners: 0,
  });

  useEffect(() => {
    const duration = 2000; // 2 seconds animation
    const steps = 50;
    const stepDuration = duration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      setCounts({
        clients: Math.min(Math.round((statsData[0].target / steps) * step), statsData[0].target),
        jobs: Math.min(Math.round((statsData[1].target / steps) * step), statsData[1].target),
        satisfaction: Math.min(Math.round((statsData[2].target / steps) * step), statsData[2].target),
        support: Math.min(Math.round((statsData[3].target / steps) * step), statsData[3].target),
        cleaners: Math.min(Math.round((statsData[4].target / steps) * step), statsData[4].target),
      });

      if (step >= steps) {
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] text-white overflow-hidden shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 text-center items-center">
          {statsData.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`flex flex-col items-center p-4 rounded-2xl ${
                  stat.id === 'satisfaction' ? 'col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white mb-4 shadow-lg backdrop-blur-sm">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Animated counter number */}
                <div className="text-3xl sm:text-4xl font-black tracking-tight mb-1 flex items-baseline justify-center">
                  <span>{counts[stat.id].toLocaleString()}</span>
                  <span className="text-teal-200">{stat.suffix}</span>
                </div>

                {/* Label */}
                <p className="text-xs sm:text-sm font-bold text-teal-50 uppercase tracking-widest opacity-90">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
