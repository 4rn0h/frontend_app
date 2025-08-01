import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Users, Award, Globe } from 'lucide-react';

export function AboutPage() {
  const { t } = useTranslation();

  const stats = [
    { icon: Users, value: '1000+', label: 'Happy Customers' },
    { icon: Award, value: '5+', label: 'Years Experience' },
    { icon: Globe, value: '2', label: 'Countries Served' },
    { icon: MapPin, value: '2', label: 'Office Locations' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-4xl font-bold text-gray-900 mb-6">
            {t('aboutUs')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            RoyaMotors UK is your trusted partner for premium car imports from Japan to Kenya and Tanzania. 
            We specialize in delivering quality vehicles with exceptional service.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <Icon className="mx-auto text-red-600 mb-4" size={48} />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
        >
          <div>
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-6">
              {t('ourStory')}
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>
                Founded with a vision to make quality Japanese vehicles accessible across East Africa, 
                RoyaMotors UK has grown from a small import business to a trusted name in the automotive industry.
              </p>
              <p>
                Our journey began with a simple belief: everyone deserves access to reliable, well-maintained 
                vehicles at fair prices. Today, we continue to uphold this principle while expanding our 
                services across Kenya and Tanzania.
              </p>
              <p>
                With our extensive network in Japan and deep understanding of the East African market, 
                we bridge the gap between quality Japanese engineering and local automotive needs.
              </p>
            </div>
          </div>
          <div>
            <img
              src="https://images.pexels.com/photos/1164778/pexels-photo-1164778.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Our story"
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
        </motion.div>

        {/* Our Mission */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-16"
        >
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-6 text-center">
            {t('ourMission')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Quality Assurance</h3>
              <p className="text-gray-600">
                Every vehicle in our inventory undergoes rigorous inspection to ensure 
                it meets our high standards of quality and reliability.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Customer Focus</h3>
              <p className="text-gray-600">
                We prioritize our customers' needs, providing personalized service 
                and support throughout the entire car buying journey.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Global Reach</h3>
              <p className="text-gray-600">
                With offices in both Kenya and Tanzania, we serve customers 
                across East Africa with local expertise and international standards.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Locations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">Nairobi Office</h3>
            <div className="space-y-2 text-gray-700">
              <p><strong>Address:</strong> Westlands, Nairobi, Kenya</p>
              <p><strong>Phone:</strong> +254 700 123 456</p>
              <p><strong>Email:</strong> nairobi@royamotors.com</p>
              <p><strong>Hours:</strong> Mon-Sat 8:00 AM - 6:00 PM</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">Dar es Salaam Office</h3>
            <div className="space-y-2 text-gray-700">
              <p><strong>Address:</strong> Masaki, Dar es Salaam, Tanzania</p>
              <p><strong>Phone:</strong> +255 700 123 456</p>
              <p><strong>Email:</strong> darsalaam@royamotors.com</p>
              <p><strong>Hours:</strong> Mon-Sat 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}