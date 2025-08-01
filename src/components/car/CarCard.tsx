import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Heart, MapPin, Calendar, Gauge, Fuel, Settings, Star, Eye } from 'lucide-react';
import { Car } from '../../types';
import { useApp } from '../../contexts/AppContext';

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  const { t } = useTranslation();
  const { state, dispatch } = useApp();
  const isFavorite = state.favorites.includes(car.id);

  const formatPrice = (price: number) => {
    const convertedPrice = price * state.currency.rate;
    return `${state.currency.symbol} ${convertedPrice.toLocaleString()}`;
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isFavorite) {
      dispatch({ type: 'REMOVE_FAVORITE', payload: car.id });
    } else {
      dispatch({ type: 'ADD_FAVORITE', payload: car.id });
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:shadow-yellow-600/20">
        {/* Image */}
        <div className="relative overflow-hidden h-48">
          <img
            src={car.images[0]}
            alt={`${car.make} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {car.verified && (
              <div className="bg-yellow-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                <Star size={12} />
                {t('verified')}
              </div>
            )}
            {car.isNew && (
              <div className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                {t('justArrived')}
              </div>
            )}
          </div>

          {/* Favorite */}
          <button
            onClick={toggleFavorite}
            className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
              isFavorite
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-white/80 text-gray-600 hover:bg-red-600 hover:text-white'
            }`}
          >
            <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>

          {/* View Details Button */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Link
              to={`/cars/${car.id}`}
              className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-yellow-600 hover:text-white transition-colors duration-300 flex items-center gap-2"
            >
              <Eye size={16} />
              {t('viewDetails')}
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title & Price */}
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-serif font-semibold text-lg text-gray-900">
                {car.make} {car.model}
              </h3>
              <p className="text-gray-600 text-sm">{car.year}</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-yellow-600">
                {formatPrice(car.price)}
              </p>
            </div>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-2 mb-3 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Gauge size={14} />
              <span>{car.mileage.toLocaleString()} km</span>
            </div>
            <div className="flex items-center gap-1">
              <Fuel size={14} />
              <span>{car.fuelType}</span>
            </div>
            <div className="flex items-center gap-1">
              <Settings size={14} />
              <span>{car.transmission}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{car.location}</span>
            </div>
          </div>

          {/* Features */}
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {car.features.slice(0, 3).map((feature, index) => (
                <span
                  key={index}
                  className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                >
                  {feature}
                </span>
              ))}
              {car.features.length > 3 && (
                <span className="text-xs text-gray-500">
                  +{car.features.length - 3} more
                </span>
              )}
            </div>
          </div>

          {/* CTA */}
          <Link
            to={`/cars/${car.id}`}
            className="block w-full text-center bg-red-600 text-white py-2 rounded-lg font-medium hover:bg-red-700 transition-colors duration-300"
          >
            {t('viewDetails')}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}