import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { apiService } from './apiService';

class AuthService {
  constructor() {
    this.configureGoogleSignIn();
  }

  private configureGoogleSignIn() {
    GoogleSignin.configure({
      webClientId: 'your-web-client-id.googleusercontent.com',
      offlineAccess: true,
    });
  }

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
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      
      // Send Google token to your backend
      const response = await fetch(`${apiService}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: userInfo.idToken }),
      });
      
      const data = await response.json();
      await this.storeTokens(data.token);
      return data;
    } catch (error) {
      throw error;
    }
  }

  async logout() {
    try {
      await GoogleSignin.signOut();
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