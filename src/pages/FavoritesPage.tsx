import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useCars } from '../hooks/useApi';
import { CarCard } from '../components/car/CarCard';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export function FavoritesPage() {
  const { t } = useTranslation();
  const { state } = useApp();
  const { cars, loading } = useCars();

  const favoriteCars = cars.filter(car => state.favorites.includes(car.id));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Heart className="text-red-600" size={32} />
            <h1 className="font-serif text-4xl font-bold text-gray-900">
              {t('favorites')}
            </h1>
          </div>
          <p className="text-gray-600">
            Your saved vehicles ({favoriteCars.length})
          </p>
        </motion.div>

        {favoriteCars.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center py-16"
          >
            <Heart className="mx-auto text-gray-300 mb-4" size={64} />
            <h2 className="font-serif text-2xl font-bold text-gray-900 mb-2">
              No favorites yet
            </h2>
            <p className="text-gray-600 mb-8">
              Start adding cars to your favorites to see them here!
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {favoriteCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}