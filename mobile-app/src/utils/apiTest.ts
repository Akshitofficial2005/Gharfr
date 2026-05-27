// API Connection Test Utility
import { ENV } from '../config/environment';

export const testAPIConnection = async () => {
  try {
    console.log('Testing API connection to:', ENV.API_BASE_URL);
    
    const response = await fetch(`${ENV.API_BASE_URL}/api/cors-test`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      console.log('✅ API Connection successful:', data);
      return { success: true, data };
    } else {
      console.error('❌ API Connection failed:', response.status, response.statusText);
      return { success: false, error: `HTTP ${response.status}` };
    }
  } catch (error) {
    console.error('❌ API Connection error:', error);
    return { success: false, error: error.message };
  }
};

export const testAuthEndpoint = async () => {
  try {
    console.log('Testing auth endpoint...');
    
    const response = await fetch(`${ENV.API_BASE_URL}/api/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer test-token',
      },
    });

    console.log('Auth endpoint response status:', response.status);
    return { success: response.status === 401, message: 'Expected 401 for invalid token' };
  } catch (error) {
    console.error('❌ Auth endpoint test error:', error);
    return { success: false, error: error.message };
  }
};