// API Service for mobile app
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ENV } from '../config/environment';

interface ApiConfig {
  baseURL: string;
  timeout: number;
}

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  avatar?: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone: string;
  role?: string;
}

interface PG {
  id: string;
  name: string;
  description: string;
  location: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  price: {
    monthly: number;
    security: number;
  };
  amenities: string[];
  images: string[];
  contact: {
    owner: string;
    phone: string;
    email: string;
  };
  availability: {
    totalRooms: number;
    availableRooms: number;
  };
  rating: number;
  reviews: number;
  verified: boolean;
}

interface Booking {
  id: string;
  pgId: string;
  userId: string;
  pg: PG;
  startDate: string;
  endDate?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  amount: number;
  paymentStatus: 'pending' | 'paid' | 'failed';
  createdAt: string;
}

class ApiService {
  private config: ApiConfig;
  private token: string | null = null;

  constructor() {
    this.config = {
      baseURL: __DEV__ ? 'http://localhost:5001' : ENV.API_BASE_URL,
      timeout: 10000,
    };
    this.initializeToken();
  }

  private async initializeToken() {
    try {
      this.token = await AsyncStorage.getItem('authToken');
    } catch (error) {
      console.error('Error loading token:', error);
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.config.baseURL}/api${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.config.timeout);

      const response = await fetch(url, {
        ...options,
        headers,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth methods
  async login(data: LoginRequest): Promise<{ user: User; token: string }> {
    const response = await this.request<{ user: User; token: string }>(
      '/auth/login',
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    );

    this.token = response.token;
    await AsyncStorage.setItem('authToken', response.token);
    await AsyncStorage.setItem('user', JSON.stringify(response.user));

    return response;
  }

  async register(data: RegisterRequest): Promise<{ user: User; token: string }> {
    const response = await this.request<{ user: User; token: string }>(
      '/auth/register',
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    );

    this.token = response.token;
    await AsyncStorage.setItem('authToken', response.token);
    await AsyncStorage.setItem('user', JSON.stringify(response.user));

    return response;
  }

  async logout(): Promise<void> {
    this.token = null;
    await AsyncStorage.multiRemove(['authToken', 'user']);
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const userString = await AsyncStorage.getItem('user');
      return userString ? JSON.parse(userString) : null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  // PG methods with error handling
  async getPGs(filters?: {
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    amenities?: string[];
  }): Promise<PG[]> {
    try {
      const queryParams = new URLSearchParams();
      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            if (Array.isArray(value)) {
              value.forEach(v => queryParams.append(key, v));
            } else {
              queryParams.append(key, value.toString());
            }
          }
        });
      }

      const response = await this.request<PG[]>(`/pgs?${queryParams.toString()}`);
      return Array.isArray(response) ? response : [];
    } catch (error) {
      console.error('Error fetching PGs:', error);
      return [];
    }
  }

  async getPG(id: string): Promise<PG | null> {
    try {
      return await this.request<PG>(`/pgs/${id}`);
    } catch (error) {
      console.error('Error fetching PG:', error);
      return null;
    }
  }

  async searchPGs(query: string): Promise<PG[]> {
    try {
      const response = await this.request<PG[]>(`/pgs/search?q=${encodeURIComponent(query)}`);
      return Array.isArray(response) ? response : [];
    } catch (error) {
      console.error('Error searching PGs:', error);
      return [];
    }
  }

  // Booking methods
  async getBookings(): Promise<Booking[]> {
    try {
      const response = await this.request<Booking[]>('/bookings');
      return Array.isArray(response) ? response : [];
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return [];
    }
  }

  async createBooking(pgId: string, startDate: string): Promise<Booking | null> {
    try {
      return await this.request<Booking>('/bookings', {
        method: 'POST',
        body: JSON.stringify({ pgId, startDate }),
      });
    } catch (error) {
      console.error('Error creating booking:', error);
      return null;
    }
  }

  async cancelBooking(bookingId: string): Promise<boolean> {
    try {
      await this.request(`/bookings/${bookingId}/cancel`, {
        method: 'POST',
      });
      return true;
    } catch (error) {
      console.error('Error cancelling booking:', error);
      return false;
    }
  }

  // Payment methods
  async createPayment(bookingId: string, amount: number): Promise<{ paymentId: string; orderId: string } | null> {
    try {
      return await this.request<{ paymentId: string; orderId: string }>('/payments/create', {
        method: 'POST',
        body: JSON.stringify({ bookingId, amount }),
      });
    } catch (error) {
      console.error('Error creating payment:', error);
      return null;
    }
  }

  async verifyPayment(paymentId: string, signature: string): Promise<boolean> {
    try {
      const response = await this.request<{ success: boolean }>('/payments/verify', {
        method: 'POST',
        body: JSON.stringify({ paymentId, signature }),
      });
      return response.success;
    } catch (error) {
      console.error('Error verifying payment:', error);
      return false;
    }
  }

  // Profile methods
  async updateProfile(data: Partial<User>): Promise<User | null> {
    try {
      return await this.request<User>('/users/profile', {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      return null;
    }
  }

  async uploadAvatar(imageUri: string): Promise<{ avatarUrl: string } | null> {
    try {
      const formData = new FormData();
      formData.append('avatar', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'avatar.jpg',
      } as any);

      const response = await fetch(`${this.config.baseURL}/api/users/avatar`, {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${this.token}`,
        },
      });

      return response.json();
    } catch (error) {
      console.error('Error uploading avatar:', error);
      return null;
    }
  }
}

export const apiService = new ApiService();
export type { User, PG, Booking, LoginRequest, RegisterRequest };