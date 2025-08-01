import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      "home": "Home",
      "cars": "Cars",
      "about": "About",
      "contact": "Contact",
      "admin": "Admin",
      "favorites": "Favorites",
      
      // Currency & Language
      "currency": "Currency",
      "language": "Language",
      
      // Hero Section
      "heroTitle": "Find Your Perfect Car",
      "heroSubtitle": "Premium imports from Japan to Kenya & Tanzania",
      "searchCars": "Search Cars",
      "viewAllCars": "View All Cars",
      
      // Car Listings
      "featuredCars": "Featured Cars",
      "bestDeals": "Best Deals",
      "newArrivals": "New Arrivals",
      "luxuryCars": "Luxury Cars",
      "verified": "Verified",
      "justArrived": "Just Arrived",
      
      // Filters
      "filters": "Filters",
      "make": "Make",
      "model": "Model",
      "year": "Year",
      "priceRange": "Price Range",
      "mileageRange": "Mileage Range",
      "fuelType": "Fuel Type",
      "transmission": "Transmission",
      "location": "Location",
      "resetFilters": "Reset Filters",
      "applyFilters": "Apply Filters",
      
      // Car Details
      "features": "Features",
      "specifications": "Specifications",
      "contactUs": "Contact Us",
      "bookTestDrive": "Book Test Drive",
      "priceAlert": "Price Alert",
      "addToFavorites": "Add to Favorites",
      "removeFromFavorites": "Remove from Favorites",
      
      // Contact
      "callUs": "Call Us",
      "whatsapp": "WhatsApp",
      "email": "Email",
      "inquireNow": "Inquire Now",
      
      // Forms
      "name": "Name",
      "phone": "Phone",
      "message": "Message",
      "submit": "Submit",
      "preferredDate": "Preferred Date",
      "preferredTime": "Preferred Time",
      
      // Admin
      "login": "Login",
      "dashboard": "Dashboard",
      "inventory": "Inventory",
      "leads": "Leads",
      "addNewCar": "Add New Car",
      "editCar": "Edit Car",
      "deleteCar": "Delete Car",
      
      // Testimonials
      "testimonials": "What Our Customers Say",
      
      // About
      "aboutUs": "About Us",
      "ourStory": "Our Story",
      "ourMission": "Our Mission",
      
      // Common
      "loading": "Loading...",
      "noResults": "No results found",
      "viewDetails": "View Details",
      "backToHome": "Back to Home"
    }
  },
  sw: {
    translation: {
      // Navigation
      "home": "Nyumbani",
      "cars": "Magari",
      "about": "Kuhusu",
      "contact": "Mawasiliano",
      "admin": "Msimamizi",
      "favorites": "Vipendwa",
      
      // Currency & Language
      "currency": "Sarafu",
      "language": "Lugha",
      
      // Hero Section
      "heroTitle": "Pata Gari Lako Kamili",
      "heroSubtitle": "Magari bora kutoka Japan kwa Kenya na Tanzania",
      "searchCars": "Tafuta Magari",
      "viewAllCars": "Ona Magari Yote",
      
      // Car Listings
      "featuredCars": "Magari Maalumu",
      "bestDeals": "Ofa Bora",
      "newArrivals": "Magari Mapya",
      "luxuryCars": "Magari ya Kifahari",
      "verified": "Imehakikishwa",
      "justArrived": "Yamefika Tu",
      
      // Filters
      "filters": "Vichujio",
      "make": "Aina",
      "model": "Muundo",
      "year": "Mwaka",
      "priceRange": "Bei",
      "mileageRange": "Maili",
      "fuelType": "Aina ya Mafuta",
      "transmission": "Gearbox",
      "location": "Mahali",
      "resetFilters": "Rudisha Vichujio",
      "applyFilters": "Tumia Vichujio",
      
      // Car Details
      "features": "Vipengele",
      "specifications": "Maelezo",
      "contactUs": "Wasiliana Nasi",
      "bookTestDrive": "Ongoza Kwa Majaribio",
      "priceAlert": "Onyo la Bei",
      "addToFavorites": "Ongeza Vipendwa",
      "removeFromFavorites": "Ondoa Vipendwa",
      
      // Contact
      "callUs": "Piga Simu",
      "whatsapp": "WhatsApp",
      "email": "Barua Pepe",
      "inquireNow": "Uliza Sasa",
      
      // Forms
      "name": "Jina",
      "phone": "Simu",
      "message": "Ujumbe",
      "submit": "Tuma",
      "preferredDate": "Tarehe Unayopendelea",
      "preferredTime": "Muda Unaopendelea",
      
      // Admin
      "login": "Ingia",
      "dashboard": "Dashibodi",
      "inventory": "Hesabu",
      "leads": "Wateja",
      "addNewCar": "Ongeza Gari Jipya",
      "editCar": "Hariri Gari",
      "deleteCar": "Futa Gari",
      
      // Testimonials
      "testimonials": "Wateja Wetu Wanasema Nini",
      
      // About
      "aboutUs": "Kuhusu Sisi",
      "ourStory": "Hadithi Yetu",
      "ourMission": "Dhumuni Letu",
      
      // Common
      "loading": "Inapakia...",
      "noResults": "Hakuna matokeo",
      "viewDetails": "Ona Maelezo",
      "backToHome": "Rudi Nyumbani"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;