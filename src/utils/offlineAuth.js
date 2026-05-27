/**
 * Offline authentication utilities
 */

// Check if we have an offline authenticated user
export const checkOfflineAuth = async () => {
  if (!('caches' in window)) {
    return null;
  }
  
  try {
    const cache = await caches.open('auth-cache');
    const response = await cache.match('/api/auth/offline-user');
    
    if (response) {
      const userData = await response.json();
      return userData;
    }
  } catch (error) {
    console.error('Error checking offline auth:', error);
  }
  
  return null;
};

// Handle Google authentication with offline support
export const handleGoogleAuth = async () => {
  throw new Error('Google authentication is removed from this application');
};

export default {
  checkOfflineAuth,
  handleGoogleAuth
};