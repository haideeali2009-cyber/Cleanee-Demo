import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Building2, HelpCircle } from 'lucide-react';

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  const [billingPeriod, setBillingPeriod] = useState<'once' | 'monthly'>('once');

  const plans = [
    {
      name: 'Basic Cleaning',
      subtitle: 'Small Apartment',
      price: billingPeriod === 'once' ? 99 : 79,
      period: billingPeriod === 'once' ? '/service' : '/month',
      description: 'Ideal for small apartments, condos, and busy individuals needing a touch-up.',
      features: [
        'Dusting of all visible surfaces',
        'Vacuuming & mopping of all floors',
        'Bathroom sanitization (1 bath)',
        'Kitchen exterior wiping',
        'Trash bin emptying',
        'Takes approx 1.5 - 2 hours'
      ],
      popular: false,
      cta: 'Book Basic Clean',
      color: 'border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900',
    },
    {
      name: 'Standard Cleaning',
      subtitle: 'Family Home',
      price: billingPeriod === 'once' ? 179 : 149,
      period: billingPeriod === 'once' ? '/service' : '/month',
      description: 'Comprehensive general upkeep for standard family homes and properties.',
      features: [
        'Everything in Basic Clean',
        'Up to 3 bedrooms & 2 bathrooms',
        'Kitchen deep-wipe including microwave',
        'Bed making & linen replacement',
        'Mirrors & glass surfaces polished',
        'Baseboard light dusting',
        'Takes approx 3 - 4 hours'
      ],
      popular: true,
      cta: 'Book Standard Clean',
      color: 'border-teal-500 bg-white dark:bg-gray-900 shadow-xl shadow-teal-500/5 relative',
    },
    {
      name: 'Deep Cleaning',
      subtitle: 'Complete Property',
      price: billingPeriod === 'once' ? 299 : 249,
      period: billingPeriod === 'once' ? '/service' : '/month',
      description: 'An intense, thorough reset designed to eliminate heavy dirt, soap scums and stains.',
      features: [
        'Everything in Standard Clean',
        'Intense scrubbing of bathroom tiles',
        'Heavy dust extraction (vents, fans)',
        'Wiping of window sills & frames',
        'Detailing of doors & door frames',
        'Stove degreasing & hood clean',
        'Takes approx 5 - 7 hours'
      ],
      popular: false,
      cta: 'Book Deep Clean',
      color: 'border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900',
    },
    {
      name: 'Commercial Cleaning',
      subtitle: 'Custom Quote',
      price: 'Custom',
      period: '',
      description: 'Tailored facility management for offices, studios, clinics, and workspaces.',
      features: [
        'Custom janitorial frequency',
        'Workspace & meeting room sanitizing',
        'Heavy-traffic carpet vacuuming',
        'Office bathroom deep hygiene',
        'Dedicated site manager & audit logs',
        'Flexible overnight hours available'
      ],
      popular: false,
      cta: 'Request Commercial Quote',
      color: 'border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900',
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pricing Matrices</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Transparent Rates, Pure Value
          </h2>
          
          <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg">
            Choose the cleaning tier that matches your property. Save up to <span className="font-bold text-[#2EC4B6]">20% on monthly recurring cleanings</span>.
          </p>

          {/* Toggle Period */}
          <div className="pt-6 flex justify-center">
            <div className="bg-gray-100 dark:bg-gray-900 p-1.5 rounded-2xl flex items-center gap-1 border border-gray-200/50 dark:border-gray-800">
              <button
                onClick={() => setBillingPeriod('once')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  billingPeriod === 'once'
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-md'
                    : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-300'
                }`}
              >
                One-Time Service
              </button>
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  billingPeriod === 'monthly'
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-md'
                    : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-300'
                }`}
              >
                <span>Recurring Monthly</span>
                <span className="px-1.5 py-0.5 bg-teal-500 text-white text-[9px] font-black rounded-md uppercase animate-pulse">Save 20%</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 flex flex-col justify-between hover:shadow-2xl hover:border-teal-500/20 dark:hover:border-teal-500/20 transition-all ${plan.color}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] text-white text-[10px] font-extrabold uppercase rounded-full tracking-wider shadow-md">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{plan.name}</h3>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 dark:bg-gray-950 px-2.5 py-1 rounded-lg">
                    {plan.subtitle}
                  </span>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-1 text-gray-900 dark:text-white">
                  {typeof plan.price === 'number' ? (
                    <>
                      <span className="text-4xl font-extrabold">$</span>
                      <span className="text-5xl font-black">{plan.price}</span>
                      <span className="text-sm font-medium text-gray-400">{plan.period}</span>
                    </>
                  ) : (
                    <span className="text-3xl font-black bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                      Custom Quote
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed min-h-[48px]">
                  {plan.description}
                </p>

                {/* Feature checklist */}
                <ul className="space-y-3.5 pt-6 border-t border-gray-100 dark:border-gray-800">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300">
                      <Check className="w-4 h-4 text-[#2EC4B6] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <div className="pt-8">
                <button
                  id={`pricing-book-${plan.name.toLowerCase().replace(/\s/g, '-')}`}
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] text-white shadow-lg hover:opacity-95'
                      : 'bg-gray-50 dark:bg-gray-800 hover:bg-teal-500 hover:text-white dark:hover:bg-teal-500 text-gray-800 dark:text-white border border-gray-200/50 dark:border-gray-700 hover:border-transparent'
                  }`}
                >
                  {plan.name === 'Commercial Cleaning' ? <Building2 className="w-4 h-4" /> : null}
                  <span>{plan.cta}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Support disclaimer */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-sm text-gray-400">
          <HelpCircle className="w-5 h-5 text-gray-400" />
          <span>Need a customized plan for massive facilities, healthcare clinics, or recurring commercial spaces?</span>
          <a href="#contact" className="font-bold text-[#2EC4B6] hover:underline">Get a detailed bid &rarr;</a>
        </div>
      </div>
    </section>
  );
}
