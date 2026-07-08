import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Calendar, Clock, User, Check, Mail, Phone, MapPin, 
  ClipboardList, CheckCircle2, ShieldCheck, Award, Flame, 
  IceCream, Shirt, Sun, Smile, HelpCircle
} from 'lucide-react';
import { SERVICES_DATA, EXTRAS_DATA } from '../data/services';

interface BookingSystemProps {
  preselectedServiceId?: string;
  onBookingComplete?: () => void;
}

const BEDROOM_OPTIONS = [
  { id: 'studio', name: 'Studio', price: 0 },
  { id: '1bed', name: '1 Bed', price: 15 },
  { id: '2bed', name: '2 Beds', price: 35 },
  { id: '3bed', name: '3 Beds', price: 55 },
  { id: '4bed', name: '4 Beds', price: 75 },
  { id: '5bed', name: '5+ Beds', price: 100 },
];

const BATHROOM_OPTIONS = [
  { id: '1bath', name: '1 Bath', price: 0 },
  { id: '1.5bath', name: '1.5 Baths', price: 15 },
  { id: '2bath', name: '2 Baths', price: 25 },
  { id: '2.5bath', name: '2.5 Baths', price: 35 },
  { id: '3bath', name: '3+ Baths', price: 50 },
];

const ARRIVAL_WINDOWS = [
  { id: 'morning', name: '08:00 AM - 11:00 AM (Morning Window)' },
  { id: 'turnover', name: '11:00 AM - 02:00 PM (Turnover Window)' },
  { id: 'afternoon', name: '02:00 PM - 05:00 PM (Afternoon Window)' },
  { id: 'evening', name: '05:00 PM - 08:00 PM (Evening Window)' },
];

export default function BookingSystem({ preselectedServiceId = 'residential', onBookingComplete }: BookingSystemProps) {
  // Main form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    serviceId: preselectedServiceId,
    bedroomsId: '2bed',
    bathroomsId: '2bath',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    arrivalWindowId: 'turnover',
    specialNotes: '',
    extras: [] as string[],
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Sync with prop when it changes (e.g. from service cards or pricing selection)
  useEffect(() => {
    if (preselectedServiceId) {
      setFormData(prev => ({ ...prev, serviceId: preselectedServiceId }));
    }
  }, [preselectedServiceId]);

  // Compute Cost
  const selectedService = SERVICES_DATA.find(s => s.id === formData.serviceId) || SERVICES_DATA[0];
  const selectedBedrooms = BEDROOM_OPTIONS.find(b => b.id === formData.bedroomsId) || BEDROOM_OPTIONS[0];
  const selectedBathrooms = BATHROOM_OPTIONS.find(b => b.id === formData.bathroomsId) || BATHROOM_OPTIONS[0];

  const basePrice = selectedService.startingPrice;
  const bedroomsPrice = selectedBedrooms.price;
  const bathroomsPrice = selectedBathrooms.price;

  const extrasTotal = formData.extras.reduce((sum, extraId) => {
    const extra = EXTRAS_DATA.find(e => e.id === extraId);
    return sum + (extra ? extra.price : 0);
  }, 0);

  const estimatedTotal = basePrice + bedroomsPrice + bathroomsPrice + extrasTotal;

  // Toggle extras helper
  const handleToggleExtra = (extraId: string) => {
    setFormData(prev => {
      const current = [...prev.extras];
      const index = current.indexOf(extraId);
      if (index > -1) {
        current.splice(index, 1);
      } else {
        current.push(extraId);
      }
      return { ...prev, extras: current };
    });
  };

  // Field change helper
  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Validation
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email Address is invalid';
    }
    if (!formData.phone.trim()) errors.phone = 'Phone Number is required';
    if (!formData.address.trim()) errors.address = 'Property Address is required';
    if (!formData.date) errors.date = 'Preferred Date is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      // Scroll to top of section or show notification
      const element = document.getElementById('booking');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    // Generate random booking tracking ID
    const randomId = 'CLC-' + Math.floor(100000 + Math.random() * 900000);
    setBookingId(randomId);
    setBookingConfirmed(true);

    if (onBookingComplete) {
      onBookingComplete();
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      serviceId: 'residential',
      bedroomsId: '2bed',
      bathroomsId: '2bath',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      arrivalWindowId: 'turnover',
      specialNotes: '',
      extras: [],
    });
    setFormErrors({});
    setBookingConfirmed(false);
  };

  // Render proper icon for extras
  const renderExtraIcon = (id: string) => {
    switch (id) {
      case 'oven': return <Flame className="w-5 h-5" />;
      case 'fridge': return <IceCream className="w-5 h-5" />;
      case 'laundry': return <Shirt className="w-5 h-5" />;
      case 'windows': return <Sun className="w-5 h-5" />;
      case 'pet-hair': return <Smile className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-[#FAFBFD] to-[#F1F4F8] dark:from-gray-950 dark:to-gray-900 relative">
      {/* Visual background accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-sky-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-500/10 text-[#2EC4B6] text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Premium Scheduling Portal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Book Your Spotless Clean
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
            Configure your professional service, calculate a real-time quote, and confirm in under 60 seconds.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!bookingConfirmed ? (
            <motion.div 
              key="booking-form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              
              {/* Left Column: Form (Span 8) */}
              <form onSubmit={handleSubmit} id="booking-form-element" className="lg:col-span-8 bg-white dark:bg-slate-900/60 border border-gray-150 dark:border-slate-800/80 backdrop-blur rounded-3xl p-6 sm:p-10 shadow-xl space-y-8">
                
                {/* Section 1: Customer Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-slate-800">
                    <User className="w-5 h-5 text-[#2EC4B6]" />
                    <span>Customer Information</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Full Name *</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <input 
                          type="text" 
                          placeholder="John Doe"
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none transition-all ${
                            formErrors.fullName 
                              ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20' 
                              : 'border-gray-200 dark:border-slate-800 focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50'
                          }`}
                        />
                      </div>
                      {formErrors.fullName && <p className="text-xs font-medium text-red-500">{formErrors.fullName}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <input 
                          type="email" 
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none transition-all ${
                            formErrors.email 
                              ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20' 
                              : 'border-gray-200 dark:border-slate-800 focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50'
                          }`}
                        />
                      </div>
                      {formErrors.email && <p className="text-xs font-medium text-red-500">{formErrors.email}</p>}
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <input 
                          type="tel" 
                          placeholder="(555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none transition-all ${
                            formErrors.phone 
                              ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20' 
                              : 'border-gray-200 dark:border-slate-800 focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50'
                          }`}
                        />
                      </div>
                      {formErrors.phone && <p className="text-xs font-medium text-red-500">{formErrors.phone}</p>}
                    </div>
                  </div>
                </div>

                {/* Section 2: Property Address */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Property Street Address *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#2EC4B6]" />
                      <input 
                        type="text" 
                        placeholder="123 Queen St W, Toronto, ON"
                        value={formData.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                        className={`w-full pl-11 pr-4 py-3.5 rounded-xl border bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none transition-all ${
                          formErrors.address 
                            ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20' 
                            : 'border-gray-200 dark:border-slate-800 focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50'
                        }`}
                      />
                    </div>
                    {formErrors.address && <p className="text-xs font-medium text-red-500">{formErrors.address}</p>}
                  </div>
                </div>

                {/* Section 3: Service Parameters */}
                <div className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {/* Service Type */}
                    <div className="md:col-span-6 space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Service Type *</label>
                      <select
                        value={formData.serviceId}
                        onChange={(e) => handleChange('serviceId', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50 font-medium cursor-pointer"
                      >
                        {SERVICES_DATA.map(s => (
                          <option key={s.id} value={s.id} className="dark:bg-slate-900">{s.name} (Starts ${s.startingPrice})</option>
                        ))}
                      </select>
                    </div>

                    {/* Bedrooms */}
                    <div className="md:col-span-3 space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Bedrooms</label>
                      <select
                        value={formData.bedroomsId}
                        onChange={(e) => handleChange('bedroomsId', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50 font-medium cursor-pointer"
                      >
                        {BEDROOM_OPTIONS.map(b => (
                          <option key={b.id} value={b.id} className="dark:bg-slate-900">{b.name}</option>
                        ))}
                      </select>
                    </div>

                    {/* Bathrooms */}
                    <div className="md:col-span-3 space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Bathrooms</label>
                      <select
                        value={formData.bathroomsId}
                        onChange={(e) => handleChange('bathroomsId', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50 font-medium cursor-pointer"
                      >
                        {BATHROOM_OPTIONS.map(b => (
                          <option key={b.id} value={b.id} className="dark:bg-slate-900">{b.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 4: Preferred Timing */}
                <div className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Preferred Date */}
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Preferred Date *</label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <input 
                          type="date" 
                          min={new Date(Date.now() + 86400000).toISOString().split('T')[0]} // tomorrow onwards
                          value={formData.date}
                          onChange={(e) => handleChange('date', e.target.value)}
                          className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none transition-all cursor-pointer ${
                            formErrors.date 
                              ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20' 
                              : 'border-gray-200 dark:border-slate-800 focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50'
                          }`}
                        />
                      </div>
                      {formErrors.date && <p className="text-xs font-medium text-red-500">{formErrors.date}</p>}
                    </div>

                    {/* Arrival Window */}
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Preferred Arrival Window *</label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <select
                          value={formData.arrivalWindowId}
                          onChange={(e) => handleChange('arrivalWindowId', e.target.value)}
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50 font-medium cursor-pointer"
                        >
                          {ARRIVAL_WINDOWS.map(w => (
                            <option key={w.id} value={w.id} className="dark:bg-slate-900">{w.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 5: Custom Extras */}
                <div className="space-y-3 pt-2">
                  <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Custom Clean Add-ons (Optional)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {EXTRAS_DATA.map((extra) => {
                      const isSelected = formData.extras.includes(extra.id);
                      return (
                        <button
                          key={extra.id}
                          type="button"
                          onClick={() => handleToggleExtra(extra.id)}
                          className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between h-28 transition-all cursor-pointer relative group ${
                            isSelected
                              ? 'bg-teal-500/5 dark:bg-teal-500/10 border-[#2EC4B6] ring-1 ring-[#2EC4B6]'
                              : 'border-gray-200/85 dark:border-slate-800 bg-white/50 dark:bg-slate-900/30 hover:border-gray-300 dark:hover:border-slate-750'
                          }`}
                        >
                          <div className="flex justify-between items-start w-full">
                            <div className={`p-2 rounded-xl shrink-0 transition-colors ${
                              isSelected 
                                ? 'bg-[#2EC4B6] text-white' 
                                : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 group-hover:text-[#2EC4B6]'
                            }`}>
                              {renderExtraIcon(extra.id)}
                            </div>
                            
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                              isSelected 
                                ? 'bg-[#2EC4B6] border-transparent text-white' 
                                : 'border-gray-300 dark:border-slate-700'
                            }`}>
                              {isSelected && <Check className="w-2.5 h-2.5" />}
                            </div>
                          </div>

                          <div>
                            <p className="font-bold text-xs text-gray-800 dark:text-gray-100 leading-tight">{extra.name}</p>
                            <p className="text-[11px] text-[#2EC4B6] font-semibold mt-0.5">+${extra.price} CAD</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Section 6: Special Notes */}
                <div className="space-y-1.5 pt-2">
                  <label className="block text-[11px] font-bold text-gray-400 dark:text-gray-300 uppercase tracking-wider">Additional Notes (Key codes, specific staging directives)</label>
                  <div className="relative">
                    <ClipboardList className="absolute left-3.5 top-4.5 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
                    <textarea 
                      placeholder="E.g., front door lockbox code is 1234. Fresh sheets and coffee are in the hallway cabinet. Please double-check the balcony is vacuumed."
                      value={formData.specialNotes}
                      onChange={(e) => handleChange('specialNotes', e.target.value)}
                      rows={3}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/40 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-[#2EC4B6] focus:ring-1 focus:ring-[#2EC4B6]/50 transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] hover:opacity-95 text-white font-bold tracking-wide active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-teal-500/10 text-base"
                  >
                    <span>Confirm Booking Request</span>
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                </div>

              </form>

              {/* Right Column: Dynamic Price Panel & Supporting details (Span 4) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Panel 1: Price Estimate */}
                <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-850 shadow-xl space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-slate-100 tracking-wide">Estimated Price Breakdown</h3>
                    <div className="h-0.5 w-12 bg-[#2EC4B6] mt-2 rounded-full" />
                  </div>

                  <div className="space-y-4 text-xs text-slate-300">
                    {/* Base Clean Fee */}
                    <div className="flex justify-between items-center py-1">
                      <span className="text-slate-400">Base Service Fee ({selectedService.name})</span>
                      <span className="font-semibold text-slate-100">${basePrice} CAD</span>
                    </div>

                    {/* Bedroom Clean Fee */}
                    <div className="flex justify-between items-center py-1">
                      <span className="text-slate-400">Bedrooms ({selectedBedrooms.name})</span>
                      <span className="font-semibold text-slate-100">+${bedroomsPrice} CAD</span>
                    </div>

                    {/* Bathroom Clean Fee */}
                    <div className="flex justify-between items-center py-1">
                      <span className="text-slate-400">Bathrooms ({selectedBathrooms.name})</span>
                      <span className="font-semibold text-slate-100">+${bathroomsPrice} CAD</span>
                    </div>

                    {/* Custom Extras selected */}
                    {formData.extras.length > 0 && (
                      <div className="border-t border-slate-900 pt-3 space-y-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-teal-400">Clean Add-ons</span>
                        {formData.extras.map(extraId => {
                          const extra = EXTRAS_DATA.find(e => e.id === extraId);
                          if (!extra) return null;
                          return (
                            <div key={extraId} className="flex justify-between items-center pl-1 text-[11px]">
                              <span className="text-slate-400 flex items-center gap-1.5">
                                <span className="w-1 h-1 rounded-full bg-teal-400" />
                                {extra.name}
                              </span>
                              <span className="font-semibold text-slate-200">+${extra.price} CAD</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-900 pt-5 space-y-2">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Estimated Cost</p>
                        <p className="text-[9px] text-slate-500 mt-0.5">Taxes calculated upon billing</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl sm:text-4xl font-extrabold text-[#2EC4B6] drop-shadow-[0_0_12px_rgba(46,196,182,0.15)]">
                          ${estimatedTotal} <span className="text-xs font-bold text-[#2EC4B6] uppercase">CAD</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bullet Values */}
                  <div className="border-t border-slate-900/60 pt-5 space-y-3">
                    <div className="flex items-center gap-2.5 text-xs text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2EC4B6] shrink-0" />
                      <span>No Hidden Fees or Surcharges</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2EC4B6] shrink-0" />
                      <span>Free Damage/Stain Reporting</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2EC4B6] shrink-0" />
                      <span>100% Satisfaction Checked</span>
                    </div>
                  </div>
                </div>

                {/* Panel 2: Hubs & Support */}
                <div className="bg-white dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-3xl p-6 shadow-md space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Service Hubs & Coverage</h4>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span>Active Hubs</span>
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Now serving the Greater Toronto Area & surrounding suburbs. Crews dispatch within 3 hours for scheduled windows. Live backup teams on standby for same-day service.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2 text-[10px] font-bold text-gray-700 dark:text-gray-300">
                    <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-950/35 border border-gray-100 dark:border-slate-850 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#2EC4B6]" />
                      <span>$2M Liability Policy</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-950/35 border border-gray-100 dark:border-slate-850 flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#2EC4B6]" />
                      <span>Background Checked</span>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          ) : (
            /* Success confirmation box */
            <motion.div 
              key="booking-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl text-center space-y-8 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

              {/* Success Mark */}
              <div className="mx-auto w-20 h-20 rounded-full bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-[#2EC4B6] border-2 border-teal-500/20 shadow-lg shadow-teal-500/5">
                <Check className="w-10 h-10" />
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">Booking Request Received!</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto">
                  Thank you, <span className="font-bold text-gray-800 dark:text-white">{formData.fullName}</span>. Your scheduling inquiry has been registered in our system. A coordinator will verify crew availability and confirm your window shortly.
                </p>
              </div>

              {/* Booking Voucher details */}
              <div className="p-6 bg-gray-50 dark:bg-slate-950/40 rounded-2xl border border-gray-100 dark:border-slate-850 text-left space-y-4 max-w-md mx-auto">
                <div className="flex justify-between items-center pb-2.5 border-b border-gray-100 dark:border-slate-850">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Tracking Reference</span>
                  <span className="text-sm font-extrabold text-[#2EC4B6] bg-teal-500/10 px-2.5 py-1 rounded-lg">{bookingId}</span>
                </div>

                <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
                  <div>
                    <span className="text-gray-400 block mb-0.5">Service Requested</span>
                    <span className="font-bold text-gray-800 dark:text-gray-200">{selectedService.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">Estimated Cost</span>
                    <span className="font-bold text-[#2EC4B6]">${estimatedTotal} CAD</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">Date Selected</span>
                    <span className="font-bold text-gray-800 dark:text-gray-200">{formData.date}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block mb-0.5">Arrival Window</span>
                    <span className="font-bold text-gray-800 dark:text-gray-200">
                      {ARRIVAL_WINDOWS.find(w => w.id === formData.arrivalWindowId)?.name.split(' (')[0] || '11:00 AM - 02:00 PM'}
                    </span>
                  </div>
                  <div className="col-span-2 pt-1">
                    <span className="text-gray-400 block mb-0.5">Address</span>
                    <span className="font-bold text-gray-800 dark:text-gray-200 line-clamp-1">{formData.address}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-800 dark:text-white font-bold px-6 py-3 rounded-xl transition-all cursor-pointer text-sm"
                >
                  Create New Booking
                </button>
                <a 
                  href="#services"
                  className="w-full sm:w-auto bg-gradient-to-r from-[#2EC4B6] to-[#00A8E8] hover:opacity-95 text-white font-bold px-6 py-3 rounded-xl transition-all text-sm flex items-center justify-center gap-1"
                >
                  Return Home
                </a>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
