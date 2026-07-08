import React, { useState } from 'react';
import { Sparkles, Facebook, Instagram, Linkedin, Send, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <footer className="bg-gray-900 text-gray-400 pt-24 pb-12 border-t border-gray-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-gray-800">
          
          {/* Column 1: Info & Brand */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2EC4B6] to-[#00A8E8] flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Cleanee<span className="text-[#2EC4B6]">.</span>
              </span>
            </div>
            
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Cleanee delivers certified, eco-friendly, and insured professional cleaning services for residential homes, Airbnb listings, post-construction turnovers, and corporate commercial spaces.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a href="#" className="p-2.5 rounded-xl bg-gray-800 text-gray-400 hover:text-[#2EC4B6] hover:bg-gray-750 transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-gray-800 text-gray-400 hover:text-[#2EC4B6] hover:bg-gray-750 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-gray-800 text-gray-400 hover:text-[#2EC4B6] hover:bg-gray-750 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-black uppercase text-white tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Cleanee</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Rates</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Before & After</a></li>
              <li><a href="#faqs" className="hover:text-white transition-colors">FAQ Support</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-black uppercase text-white tracking-wider">Our Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#services" className="hover:text-white transition-colors">Residential Houseclean</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Commercial & Office</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Airbnb Turnover Clean</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Deep Detail Cleaning</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Move-In / Move-Out</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Post Construction Cleanup</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-black uppercase text-white tracking-wider">Newsletter</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Subscribe to receive monthly clean tips, hygiene checklists, and exclusive coupon codes.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white text-xs focus:outline-none focus:ring-1.5 focus:ring-[#2EC4B6] placeholder-gray-500"
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  className="absolute right-1.5 top-1.5 bg-[#2EC4B6] hover:opacity-95 text-white p-2 rounded-lg cursor-pointer transition-all"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[10px] text-emerald-500 font-bold animate-pulse">Thank you! Subscribed successfully.</p>
              )}
            </form>

            <div className="pt-2 border-t border-gray-800/80 space-y-1 text-xs">
              <a href="#" className="hover:text-[#2EC4B6] block">Careers — We're Hiring!</a>
              <a href="#" className="hover:text-white block">Privacy Policy</a>
              <a href="#" className="hover:text-white block">Terms & Conditions</a>
            </div>
          </div>

        </div>

        {/* Footer Bottom info */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <p>© {new Date().getFullYear()} Cleanee Cleaning Company LLC. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Made with precision & care for commercial and residential excellence.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
