import { useState, useEffect } from 'react';
import { Car, Inquiry, User } from '../types';

// Mock API data for development
const mockCars: Car[] = [
  {
    id: '1',
    make: 'Toyota',
    model: 'Land Cruiser',
    year: 2022,
    price: 8500000,
    mileage: 15000,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    location: 'Nairobi',
    images: [
      'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1164778/pexels-photo-1164778.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    features: ['4WD', 'Leather Seats', 'Sunroof', 'GPS Navigation', 'Backup Camera'],
    verified: true,
    isNew: true,
    category: 'luxury',
    description: 'Pristine condition Land Cruiser with full service history',
    bodyType: 'SUV',
    color: 'White'
  },
  {
    id: '2',
    make: 'BMW',
    model: 'X5',
    year: 2021,
    price: 7200000,
    mileage: 22000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    location: 'Dar es Salaam',
    images: [
      'https://images.pexels.com/photos/2882234/pexels-photo-2882234.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3311574/pexels-photo-3311574.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    features: ['Premium Sound', 'Heated Seats', 'Panoramic Roof', 'Adaptive Cruise Control'],
    verified: true,
    isNew: false,
    category: 'luxury',
    description: 'Executive luxury SUV in excellent condition',
    bodyType: 'SUV',
    color: 'Black'
  },
  {
    id: '3',
    make: 'Mercedes-Benz',
    model: 'E-Class',
    year: 2023,
    price: 6800000,
    mileage: 8000,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    location: 'Nairobi',
    images: [
      'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2684337/pexels-photo-2684337.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    features: ['AMG Package', 'Premium Interior', 'Advanced Safety Features', 'Wireless Charging'],
    verified: true,
    isNew: true,
    category: 'luxury',
    description: 'Latest model E-Class with cutting-edge technology',
    bodyType: 'Sedan',
    color: 'Silver'
  },
  {
    id: '4',
    make: 'Honda',
    model: 'CR-V',
    year: 2020,
    price: 4200000,
    mileage: 35000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    location: 'Nairobi',
    images: [
      'https://images.pexels.com/photos/1719647/pexels-photo-1719647.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    features: ['All-Wheel Drive', 'Honda Sensing', 'Apple CarPlay', 'LED Headlights'],
    verified: true,
    isNew: false,
    category: 'standard',
    description: 'Reliable family SUV with excellent fuel economy',
    bodyType: 'SUV',
    color: 'Blue'
  },
  {
    id: '5',
    make: 'Nissan',
    model: 'X-Trail',
    year: 2019,
    price: 3800000,
    mileage: 42000,
    fuelType: 'Petrol',
    transmission: 'Manual',
    location: 'Dar es Salaam',
    images: [
      'https://images.pexels.com/photos/1119796/pexels-photo-1119796.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    features: ['7 Seats', 'Roof Rails', 'Dual Climate Control', 'Parking Sensors'],
    verified: false,
    isNew: false,
    category: 'standard',
    description: 'Spacious family SUV perfect for adventures',
    bodyType: 'SUV',
    color: 'Red'
  },
  {
    id: '6',
    make: 'Audi',
    model: 'Q7',
    year: 2022,
    price: 9200000,
    mileage: 12000,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    location: 'Nairobi',
    images: [
      'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    features: ['Quattro AWD', 'Virtual Cockpit', 'Matrix LED', 'Air Suspension'],
    verified: true,
    isNew: true,
    category: 'luxury',
    description: 'Premium luxury SUV with advanced technology',
    bodyType: 'SUV',
    color: 'Grey'
  }
];

export function useCars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCars(mockCars);
      setLoading(false);
    }, 1000);
  }, []);

  return { cars, loading };
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email === 'admin@royamotors.com' && password === 'admin123') {
        const mockUser: User = {
          id: '1',
          email: 'admin@royamotors.com',
          name: 'Admin User',
          role: 'admin'
        };
        setUser(mockUser);
        localStorage.setItem('user', JSON.stringify(mockUser));
        return { success: true };
      } else {
        return { success: false, error: 'Invalid credentials' };
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return { user, login, logout, loading };
}

export function useInquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  const submitInquiry = async (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInquiry: Inquiry = {
      ...inquiry,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    
    setInquiries(prev => [...prev, newInquiry]);
    return { success: true };
  };

  return { inquiries, submitInquiry };
}