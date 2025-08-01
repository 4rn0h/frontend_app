import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-yellow-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">RM</span>
              </div>
              <span className="font-serif font-bold text-xl">RoyaMotors</span>
            </div>
            <p className="text-gray-400 text-sm">
              Premium car imports from Japan to Kenya & Tanzania. Your trusted partner for quality vehicles.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                {t('home')}
              </Link>
              <Link to="/cars" className="block text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                {t('cars')}
              </Link>
              <Link to="/about" className="block text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                {t('about')}
              </Link>
              <Link to="/contact" className="block text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                {t('contact')}
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Phone size={16} />
                <span>+254 700 123 456</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Mail size={16} />
                <span>info@royamotors.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <MapPin size={16} />
                <span>Nairobi & Dar es Salaam</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; 2025 RoyaMotors UK. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}