import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Car, User, Currency, Language } from '../types';

interface AppState {
  cars: Car[];
  favorites: string[];
  user: User | null;
  currency: Currency;
  language: Language;
  isLoading: boolean;
  searchQuery: string;
  filters: {
    make: string;
    model: string;
    minPrice: number;
    maxPrice: number;
    minMileage: number;
    maxMileage: number;
    year: string;
    fuelType: string;
    transmission: string;
    location: string;
  };
}

type AppAction =
  | { type: 'SET_CARS'; payload: Car[] }
  | { type: 'ADD_FAVORITE'; payload: string }
  | { type: 'REMOVE_FAVORITE'; payload: string }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_CURRENCY'; payload: Currency }
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_FILTERS'; payload: Partial<AppState['filters']> }
  | { type: 'RESET_FILTERS' };

const currencies: Currency[] = [
  { code: 'KES', symbol: 'KSh', rate: 1 },
  { code: 'TZS', symbol: 'TSh', rate: 2.3 }
];

const languages: Language[] = [
  { code: 'en', name: 'English' },
  { code: 'sw', name: 'Kiswahili' }
];

const initialState: AppState = {
  cars: [],
  favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
  user: null,
  currency: currencies[0],
  language: languages[0],
  isLoading: false,
  searchQuery: '',
  filters: {
    make: '',
    model: '',
    minPrice: 0,
    maxPrice: 10000000,
    minMileage: 0,
    maxMileage: 200000,
    year: '',
    fuelType: '',
    transmission: '',
    location: ''
  }
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_CARS':
      return { ...state, cars: action.payload };
    case 'ADD_FAVORITE':
      const newFavorites = [...state.favorites, action.payload];
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return { ...state, favorites: newFavorites };
    case 'REMOVE_FAVORITE':
      const filteredFavorites = state.favorites.filter(id => id !== action.payload);
      localStorage.setItem('favorites', JSON.stringify(filteredFavorites));
      return { ...state, favorites: filteredFavorites };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_CURRENCY':
      return { ...state, currency: action.payload };
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  currencies: Currency[];
  languages: Language[];
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch, currencies, languages }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}