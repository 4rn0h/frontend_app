import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CarCard } from '../car/CarCard';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { useCars } from '../../hooks/useApi';

export function FeaturedCars() {
  const { t } = useTranslation();
  const { cars, loading } = useCars();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const featuredCars = cars.filter(car => car.category === 'luxury').slice(0, 3);
  const bestDeals = cars.filter(car => car.price < 5000000).slice(0, 3);
  const newArrivals = cars.filter(car => car.isNew).slice(0, 3);

  const sections = [
    { title: t('luxuryCars'), cars: featuredCars },
    { title: t('bestDeals'), cars: bestDeals },
    { title: t('newArrivals'), cars: newArrivals },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {sections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: sectionIndex * 0.2 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="font-serif text-3xl font-bold text-gray-900">
                {section.title}
              </h2>
              <Link
                to="/cars"
                className="flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors duration-300"
              >
                View All
                <ArrowRight size={20} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.cars.map((car, index) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <CarCard car={car} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}