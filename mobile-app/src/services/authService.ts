import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiService } from './apiService';

class AuthService {
  constructor() {
    // Google Sign-In removed
  }

  // GoogleSignin configuration removed

  async login(email: string, password: string) {
    try {
      const response = await apiService.login({ email, password });
      await this.storeTokens(response.token);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async register(name: string, email: string, password: string, phone: string) {
    try {
      const response = await apiService.register({ name, email, password, phone });
      await this.storeTokens(response.token);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async googleSignIn() {
    throw new Error('Google sign-in has been removed from this application');
  }

  async logout() {
    try {
      await AsyncStorage.multiRemove(['authToken', 'refreshToken', 'user']);
      await apiService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  async getStoredToken() {
    return await AsyncStorage.getItem('authToken');
  }

  private async storeTokens(token: string) {
    await AsyncStorage.setItem('authToken', token);
  }

  async isAuthenticated() {
    const token = await this.getStoredToken();
    return !!token;
  }
}

export const authService = new AuthService();