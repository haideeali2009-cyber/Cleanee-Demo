import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, Phone, Mail, MapPin, Send, HelpCircle, 
  MessageSquare, Plus, Minus, Pin 
} from 'lucide-react';

interface ContactSectionProps {
  onOpenChat: () => void;
}

export default function ContactSection({ onOpenChat }: ContactSectionProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Residential Cleaning Quote',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Map Zoom controls simulation
  const [mapZoom, setMapZoom] = useState(14);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', subject: 'Residential Cleaning Quote', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-500/10 text-[#2EC4B6] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect With Us</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Get in Touch Instantly
          </h2>
          
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
            Have custom requirements, complex facilities, or questions? Submit our express contact desk or speak to live chat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Details Panel */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Our Central Office</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                Cleanee is headquarted in Austin, Texas, serving all residential neighborhoods, suburban communities, and the central downtown business districts.
              </p>
            </div>

            {/* Direct Lines list */}
            <div className="space-y-4">
              <a 
                href="tel:+18005552532"
                className="p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-150 dark:border-gray-800 flex items-center gap-4 hover:border-teal-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#2EC4B6]/10 text-[#2EC4B6] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Call Toll-Free</span>
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">1-800-CLEANEE</span>
                </div>
              </a>

              <a 
                href="mailto:hello@cleanee.com"
                className="p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-150 dark:border-gray-800 flex items-center gap-4 hover:border-teal-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-[#00A8E8] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Support Mailbox</span>
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">hello@cleanee.com</span>
                </div>
              </a>

              <div 
                className="p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-150 dark:border-gray-800 flex items-center gap-4 hover:border-teal-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Office Headquarters</span>
                  <span className="text-sm font-extrabold text-gray-900 dark:text-white">782 Clean Avenue, Austin TX 78701</span>
                </div>
              </div>
            </div>

            {/* Chatbot CTA Launcher */}
            <div className="p-6 bg-teal-500/5 rounded-3xl border border-teal-500/15 space-y-4">
              <div className="flex gap-3 items-start">
                <MessageSquare className="w-6 h-6 text-[#2EC4B6] shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-gray-900 dark:text-white">Looking for Immediate Chat?</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Our instant virtual chatbot assistant runs in real-time, matching standard questions instantly.
                  </p>
                </div>
              </div>
              <button
                onClick={onOpenChat}
                className="w-full py-3 bg-[#2EC4B6] hover:opacity-95 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer text-center"
              >
                Launch Instant Live Chat
              </button>
            </div>
          </div>

          {/* Right form and Map Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Express Form */}
            <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-150 dark:border-gray-800 shadow-sm relative">
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Send an Inquiry</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Your Name *</label>
                    <input 
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Email Address *</label>
                    <input 
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Inquiry Subject</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2EC4B6] cursor-pointer font-medium"
                  >
                    <option value="Residential Cleaning Quote">Residential Cleaning Quote</option>
                    <option value="Commercial Janitorial Bids">Commercial Janitorial Bids</option>
                    <option value="Airbnb Turnover Partnership">Airbnb Turnover Partnership</option>
                    <option value="Employment & Careers">Employment & Careers</option>
                    <option value="General Support Question">General Support Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Message / Requirements *</label>
                  <textarea
                    required
                    placeholder="Provide details about your property size, scope, frequency, or any questions..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2EC4B6] placeholder-gray-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full py-4.5 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    submitted 
                      ? 'bg-emerald-500 text-white shadow-none cursor-not-allowed'
                      : 'bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] text-white hover:opacity-95 hover:translate-y-[-1px]'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>{submitted ? 'Message Dispatched Successfully!' : 'Submit Inquiry'}</span>
                </button>
              </form>
            </div>

            {/* Styled Map Canvas (No third party map constraints, purely customized SVG/CSS blueprint map) */}
            <div className="relative w-full h-[280px] bg-slate-100 dark:bg-gray-950 rounded-3xl overflow-hidden border border-gray-250 dark:border-gray-850 shadow-sm group">
              {/* Custom Blueprint Map Grid Style */}
              <div className="absolute inset-0 z-0 bg-[radial-gradient(#ddd_1px,transparent_1px)] dark:bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] flex items-center justify-center">
                {/* Styled abstract roads & layout lines */}
                <div className="absolute top-[30%] left-0 w-full h-[15px] bg-gray-200/50 dark:bg-gray-900/40 rotate-6" />
                <div className="absolute top-[70%] left-0 w-full h-[25px] bg-gray-200/50 dark:bg-gray-900/40 -rotate-3" />
                <div className="absolute top-0 left-[40%] w-[20px] h-full bg-gray-200/50 dark:bg-gray-900/40 -rotate-12" />
                <div className="absolute top-0 left-[75%] w-[15px] h-full bg-gray-200/50 dark:bg-gray-900/40 rotate-12" />

                {/* Styled central river/lake */}
                <div className="absolute left-[5%] top-[10%] w-[35%] h-[80px] bg-sky-200/20 dark:bg-sky-950/20 rounded-full blur-xl" />

                {/* Dynamic Zoom level scaling details */}
                <div className="text-center space-y-1 relative z-10 select-none">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Downtown Business District</div>
                  <div className="text-xs font-black text-gray-500 dark:text-gray-400">782 Clean Avenue, Austin TX</div>
                </div>

                {/* Central pin overlay */}
                <div className="absolute left-[52%] top-[45%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                  <div className="h-4 w-4 bg-[#2EC4B6] rounded-full animate-ping absolute" />
                  <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-900 shadow-lg flex items-center justify-center border border-teal-500 hover:scale-110 transition-transform">
                    <Pin className="w-5 h-5 text-[#2EC4B6] fill-[#2EC4B6]" />
                  </div>
                </div>
              </div>

              {/* Map Floating UI controls */}
              <div className="absolute right-4 bottom-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-1 flex flex-col gap-1 z-30 shadow-md">
                <button 
                  onClick={() => setMapZoom(Math.min(mapZoom + 1, 18))}
                  className="p-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg cursor-pointer"
                  aria-label="Map zoom in"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <div className="h-px bg-gray-200 dark:bg-gray-800 mx-1" />
                <button 
                  onClick={() => setMapZoom(Math.max(mapZoom - 1, 10))}
                  className="p-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg cursor-pointer"
                  aria-label="Map zoom out"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute left-4 top-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg border border-gray-200 dark:border-gray-800 px-3 py-1.5 text-[10px] font-bold text-gray-800 dark:text-gray-200 z-30 shadow-md">
                Zoom Level: {mapZoom}x
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
