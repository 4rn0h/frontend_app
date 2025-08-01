import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Menu, X, Globe, DollarSign, Heart, User } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../common/Button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { state, dispatch, currencies, languages } = useApp();
  const [showCurrencyMenu, setShowCurrencyMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  const navLinks = [
    { path: '/', label: t('home') },
    { path: '/cars', label: t('cars') },
    { path: '/about', label: t('about') },
    { path: '/contact', label: t('contact') },
    { path: '/favorites', label: t('favorites') },
  ];

  const changeCurrency = (currency: typeof currencies[0]) => {
    dispatch({ type: 'SET_CURRENCY', payload: currency });
    setShowCurrencyMenu(false);
  };

  const changeLanguage = (language: typeof languages[0]) => {
    dispatch({ type: 'SET_LANGUAGE', payload: language });
    i18n.changeLanguage(language.code);
    setShowLanguageMenu(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-yellow-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">RM</span>
            </div>
            <span className="font-serif font-bold text-xl text-white">RoyaMotors</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative text-gray-300 hover:text-white transition-colors duration-300"
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-600"
                    layoutId="navbar-indicator"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setShowCurrencyMenu(!showCurrencyMenu)}
                className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <DollarSign size={16} />
                <span>{state.currency.code}</span>
              </button>
              {showCurrencyMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-24 bg-gray-800 rounded-lg shadow-lg border border-gray-700"
                >
                  {currencies.map((currency) => (
                    <button
                      key={currency.code}
                      onClick={() => changeCurrency(currency)}
                      className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${
                        state.currency.code === currency.code
                          ? 'bg-red-600 text-white'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      {currency.code}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <Globe size={16} />
                <span>{state.language.code.toUpperCase()}</span>
              </button>
              {showLanguageMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-32 bg-gray-800 rounded-lg shadow-lg border border-gray-700"
                >
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => changeLanguage(language)}
                      className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${
                        state.language.code === language.code
                          ? 'bg-red-600 text-white'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      {language.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Favorites */}
            <Link
              to="/favorites"
              className="relative text-gray-300 hover:text-white transition-colors duration-300"
            >
              <Heart size={20} />
              {state.favorites.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {state.favorites.length}
                </span>
              )}
            </Link>

            {/* Admin Login */}
            <Link to="/admin/login">
              <Button variant="outline" size="small">
                <User size={16} className="mr-1" />
                {t('admin')}
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-gray-900 border-t border-gray-800"
        >
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block text-gray-300 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-800">
              <Link to="/admin/login" onClick={() => setIsOpen(false)}>
                <Button variant="outline" size="small" className="w-full">
                  <User size={16} className="mr-1" />
                  {t('admin')}
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}