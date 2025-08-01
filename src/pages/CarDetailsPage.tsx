import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Heart, Phone, MessageCircle, Mail, Calendar, 
  MapPin, Gauge, Fuel, Settings, Star, Eye, Bell 
} from 'lucide-react';
import { useCars } from '../hooks/useApi';
import { useApp } from '../contexts/AppContext';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export function CarDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const { cars, loading } = useCars();
  const { state, dispatch } = useApp();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [showTestDriveForm, setShowTestDriveForm] = useState(false);

  const car = cars.find(c => c.id === id);
  const isFavorite = car ? state.favorites.includes(car.id) : false;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Car Not Found</h1>
          <Link to="/cars">
            <Button>{t('backToHome')}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    const convertedPrice = price * state.currency.rate;
    return `${state.currency.symbol} ${convertedPrice.toLocaleString()}`;
  };

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch({ type: 'REMOVE_FAVORITE', payload: car.id });
    } else {
      dispatch({ type: 'ADD_FAVORITE', payload: car.id });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/cars"
            className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors duration-300"
          >
            <ArrowLeft size={20} />
            Back to Cars
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src={car.images[currentImageIndex]}
                alt={`${car.make} ${car.model}`}
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {car.verified && (
                  <div className="bg-yellow-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star size={14} />
                    {t('verified')}
                  </div>
                )}
                {car.isNew && (
                  <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {t('justArrived')}
                  </div>
                )}
              </div>

              {/* Favorite */}
              <button
                onClick={toggleFavorite}
                className={`absolute top-4 right-4 p-3 rounded-full transition-all duration-300 ${
                  isFavorite
                    ? 'bg-red-600 text-white shadow-lg'
                    : 'bg-white/80 text-gray-600 hover:bg-red-600 hover:text-white'
                }`}
              >
                <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Thumbnail Gallery */}
            {car.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto">
                {car.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      currentImageIndex === index
                        ? 'border-red-600'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${car.make} ${car.model} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Car Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Title & Price */}
            <div>
              <h1 className="font-serif text-4xl font-bold text-gray-900 mb-2">
                {car.make} {car.model}
              </h1>
              <p className="text-gray-600 text-lg mb-4">{car.year} • {car.color} • {car.bodyType}</p>
              <div className="text-3xl font-bold text-yellow-600">
                {formatPrice(car.price)}
              </div>
            </div>

            {/* Key Specs */}
            <div className="grid grid-cols-2 gap-4 p-6 bg-white rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <Gauge className="text-red-600" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Mileage</p>
                  <p className="font-semibold">{car.mileage.toLocaleString()} km</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Fuel className="text-red-600" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Fuel Type</p>
                  <p className="font-semibold">{car.fuelType}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Settings className="text-red-600" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Transmission</p>
                  <p className="font-semibold">{car.transmission}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-red-600" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-semibold">{car.location}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-semibold text-lg mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed">{car.description}</p>
            </div>

            {/* Features */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-semibold text-lg mb-3">{t('features')}</h3>
              <div className="grid grid-cols-2 gap-2">
                {car.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <a
                  href="tel:+254700123456"
                  className="flex items-center justify-center gap-2 bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors duration-300"
                >
                  <Phone size={20} />
                  Call
                </a>
                <a
                  href="https://wa.me/254700123456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors duration-300"
                >
                  <MessageCircle size={20} />
                  WhatsApp
                </a>
                <button
                  onClick={() => setShowInquiryForm(true)}
                  className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300"
                >
                  <Mail size={20} />
                  Email
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={() => setShowTestDriveForm(true)}
                  className="flex items-center justify-center gap-2"
                  variant="gold"
                >
                  <Calendar size={20} />
                  {t('bookTestDrive')}
                </Button>
                <Button
                  variant="outline"
                  className="flex items-center justify-center gap-2"
                >
                  <Bell size={20} />
                  {t('priceAlert')}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}