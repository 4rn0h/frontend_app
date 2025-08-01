import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../common/Button';

const makes = ['Toyota', 'Honda', 'Nissan', 'BMW', 'Mercedes-Benz', 'Audi', 'Mazda', 'Subaru'];
const fuelTypes = ['Petrol', 'Diesel', 'Hybrid', 'Electric'];
const transmissions = ['Manual', 'Automatic'];
const locations = ['Nairobi', 'Dar es Salaam'];

export function SearchFilters() {
  const { t } = useTranslation();
  const { state, dispatch } = useApp();
  const [showFilters, setShowFilters] = useState(false);

  const handleFilterChange = (key: string, value: any) => {
    dispatch({ type: 'SET_FILTERS', payload: { [key]: value } });
  };

  const resetFilters = () => {
    dispatch({ type: 'RESET_FILTERS' });
  };

  const formatPrice = (price: number) => {
    const convertedPrice = price * state.currency.rate;
    return `${state.currency.symbol} ${(convertedPrice / 1000000).toFixed(1)}M`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search cars..."
          value={state.searchQuery}
          onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg text-gray-900">{t('filters')}</h3>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors duration-300"
        >
          <SlidersHorizontal size={20} />
          {showFilters ? 'Hide' : 'Show'} {t('filters')}
        </button>
      </div>

      {/* Filters */}
      <motion.div
        initial={false}
        animate={{ height: showFilters ? 'auto' : 0, opacity: showFilters ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
          {/* Make */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('make')}</label>
            <select
              value={state.filters.make}
              onChange={(e) => handleFilterChange('make', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">All Makes</option>
              {makes.map((make) => (
                <option key={make} value={make}>{make}</option>
              ))}
            </select>
          </div>

          {/* Year */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('year')}</label>
            <select
              value={state.filters.year}
              onChange={(e) => handleFilterChange('year', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">All Years</option>
              {Array.from({ length: 15 }, (_, i) => 2025 - i).map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* Fuel Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('fuelType')}</label>
            <select
              value={state.filters.fuelType}
              onChange={(e) => handleFilterChange('fuelType', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">All Types</option>
              {fuelTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Transmission */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('transmission')}</label>
            <select
              value={state.filters.transmission}
              onChange={(e) => handleFilterChange('transmission', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">All Types</option>
              {transmissions.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('location')}</label>
            <select
              value={state.filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">All Locations</option>
              {locations.map((location) => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('priceRange')}: {formatPrice(state.filters.minPrice)} - {formatPrice(state.filters.maxPrice)}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="10000000"
                step="100000"
                value={state.filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', parseInt(e.target.value))}
                className="flex-1"
              />
              <input
                type="range"
                min="0"
                max="10000000"
                step="100000"
                value={state.filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value))}
                className="flex-1"
              />
            </div>
          </div>

          {/* Mileage Range */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('mileageRange')}: {(state.filters.minMileage / 1000).toFixed(0)}k - {(state.filters.maxMileage / 1000).toFixed(0)}k km
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="200000"
                step="5000"
                value={state.filters.minMileage}
                onChange={(e) => handleFilterChange('minMileage', parseInt(e.target.value))}
                className="flex-1"
              />
              <input
                type="range"
                min="0"
                max="200000"
                step="5000"
                value={state.filters.maxMileage}
                onChange={(e) => handleFilterChange('maxMileage', parseInt(e.target.value))}
                className="flex-1"
              />
            </div>
          </div>
        </div>

        {/* Reset Filters */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={resetFilters}
            className="flex items-center gap-2"
          >
            <X size={16} />
            {t('resetFilters')}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}