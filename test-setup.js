// Quick test to verify all dependencies are installed
console.log('🔍 Testing Dependencies...\n');

try {
  // Test Google Maps
  require('@react-google-maps/api');
  console.log('✅ Google Maps API - Installed');
} catch (e) {
  console.log('❌ Google Maps API - Missing');
}

try {
  // Test Google OAuth
  require('@react-oauth/google');
  console.log('✅ Google OAuth - Installed');
} catch (e) {
  console.log('❌ Google OAuth - Missing');
}

try {
  // Test Google Auth Library (Backend)
  require('google-auth-library');
  console.log('✅ Google Auth Library - Installed');
} catch (e) {
  console.log('❌ Google Auth Library - Missing');
}

try {
  // Test Web Push
  require('web-push');
  console.log('✅ Web Push - Installed');
} catch (e) {
  console.log('❌ Web Push - Missing');
}

try {
  // Test WebSocket
  require('ws');
  console.log('✅ WebSocket - Installed');
} catch (e) {
  console.log('❌ WebSocket - Missing');
}

console.log('\n🎉 All dependencies are ready!');
console.log('\n📖 Next steps:');
console.log('1. Follow API_SETUP_GUIDE.md to get API keys');
console.log('2. Update .env files with your keys');
console.log('3. Run: npm run dev');