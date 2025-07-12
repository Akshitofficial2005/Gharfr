import { createContext, useContext } from 'react';

export interface AppState {
  user: any;
  pgs: any[];
  bookings: any[];
  loading: boolean;
  error: string | null;
}

export const initialState: AppState = {
  user: null,
  pgs: [],
  bookings: [],
  loading: false,
  error: null,
};

export type AppAction = 
  | { type: 'SET_USER'; payload: any }
  | { type: 'SET_PGS'; payload: any[] }
  | { type: 'SET_BOOKINGS'; payload: any[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

export const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_PGS':
      return { ...state, pgs: action.payload };
    case 'SET_BOOKINGS':
      return { ...state, bookings: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
};

export const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};