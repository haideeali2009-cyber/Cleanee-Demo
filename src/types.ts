export interface Service {
  id: string;
  name: string;
  description: string;
  startingPrice: number;
  category: 'residential' | 'commercial' | 'specialty';
  icon: string; // Lucide icon name
}

export interface ExtraService {
  id: string;
  name: string;
  price: number;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BookingState {
  serviceId: string;
  propertySize: string; // 'studio' | '1bed' | '2bed' | '3bed' | '4bed+' | 'office_small' | 'office_large'
  date: string;
  timeSlot: string;
  extras: string[]; // ids of extra services
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    specialNotes: string;
  };
  paymentMethod: 'stripe' | 'paypal' | 'cash';
}
