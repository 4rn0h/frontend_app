import React, { useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { SearchFilters } from '../components/car/SearchFilters';
import { CarCard } from '../components/car/CarCard';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { useApp } from '../contexts/AppContext';
import { useCars } from '../hooks/useApi';

export function CarsPage() {
  const { t } = useTranslation();
  const { state, dispatch } = useApp();
  const { cars, loading } = useCars();

  useEffect(() => {
    dispatch({ type: 'SET_CARS', payload: cars });
  }, [cars, dispatch]);

  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      const matchesSearch = !state.searchQuery || 
        `${car.make} ${car.model}`.toLowerCase().includes(state.searchQuery.toLowerCase());
      
      const matchesMake = !state.filters.make || car.make === state.filters.make;
      const matchesYear = !state.filters.year || car.year.toString() === state.filters.year;
      const matchesFuelType = !state.filters.fuelType || car.fuelType === state.filters.fuelType;
      const matchesTransmission = !state.filters.transmission || car.transmission === state.filters.transmission;
      const matchesLocation = !state.filters.location || car.location === state.filters.location;
      
      const matchesPrice = car.price >= state.filters.minPrice && car.price <= state.filters.maxPrice;
      const matchesMileage = car.mileage >= state.filters.minMileage && car.mileage <= state.filters.maxMileage;

      return matchesSearch && matchesMake && matchesYear && matchesFuelType && 
             matchesTransmission && matchesLocation && matchesPrice && matchesMileage;
    });
  }, [cars, state.searchQuery, state.filters]);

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
          <h1 className="font-serif text-4xl font-bold text-gray-900 mb-4">
            {t('cars')}
          </h1>
          <p className="text-gray-600">
            Discover our premium collection of imported vehicles
          </p>
        </motion.div>

        <SearchFilters />

        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCars.length} of {cars.length} cars
          </p>
        </div>

        {filteredCars.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">{t('noResults')}</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredCars.map((car, index) => (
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