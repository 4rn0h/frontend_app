export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  transmission: 'Manual' | 'Automatic';
  location: 'Nairobi' | 'Dar es Salaam';
  images: string[];
  features: string[];
  verified: boolean;
  isNew: boolean;
  category: 'luxury' | 'standard' | 'economy';
  description: string;
  bodyType: string;
  color: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

export interface Inquiry {
  id: string;
  carId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  type: 'inquiry' | 'test_drive';
  createdAt: string;
  status: 'pending' | 'contacted' | 'closed';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  message: string;
  rating: number;
  avatar?: string;
}

export interface Currency {
  code: 'KES' | 'TZS';
  symbol: string;
  rate: number;
}

export interface Language {
  code: 'en' | 'sw';
  name: string;
}