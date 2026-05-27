// Simple test - paste in browser console at https://gharfr.vercel.app

// Test 1: Check what the server actually receives
console.log('🧪 Test 1: Basic request with minimal data');
fetch('https://ghar-02ex.onrender.com/api/pgs', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: "Test",
    location: { city: "Mumbai" },
    price: 1000
  })
})
.then(r => r.json())
.then(d => console.log('Result 1:', d))
.catch(e => console.log('Error 1:', e));

// Test 2: Check server logs
console.log('🧪 Test 2: Check if server is receiving the data');
fetch('https://ghar-02ex.onrender.com/api/health')
.then(r => r.json())
.then(d => console.log('Health check:', d))
.catch(e => console.log('Health error:', e));

// Test 3: Try with different data structure
console.log('🧪 Test 3: Try with string location');
fetch('https://ghar-02ex.onrender.com/api/pgs', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: "Test String Location",
    location: "Mumbai",
    price: 1000
  })
})
.then(r => r.json())
.then(d => console.log('Result 3:', d))
.catch(e => console.log('Error 3:', e));