// Check frontend environment variables
console.log('=== VERCEL ENVIRONMENT CHECK ===');
console.log('REACT_APP_API_URL:', process.env.REACT_APP_API_URL);
console.log('NODE_ENV:', process.env.NODE_ENV);

// Check if variables are properly set
if (!process.env.REACT_APP_API_URL) {
  console.log('❌ API URL not set properly!');
} else {
  console.log('✅ API URL is set');
}