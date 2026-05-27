// Quick API Test - Run in browser console at https://gharfr.vercel.app

async function quickTest() {
  console.log('🚀 Quick API Test Starting...');
  
  // Test data
  const testData = {
    "name": "Test PG",
    "description": "Test description",
    "location": { "city": "Mumbai" },
    "price": 10000,
    "totalRooms": 5,
    "availableRooms": 5,
    "contactNumber": "9876543210",
    "amenities": ["WiFi"],
    "rules": ["No smoking"],
    "images": []
  };
  
  try {
    // Check token
    const token = localStorage.getItem('token');
    console.log('Token:', token ? 'Found' : 'Not found');
    
    if (!token) {
      console.log('❌ No token found. Please login first.');
      return;
    }
    
    // Make request
    const response = await fetch('https://ghar-02ex.onrender.com/api/pgs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(testData)
    });
    
    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ SUCCESS:', result);
    } else {
      console.log('❌ FAILED:', response.status, result);
    }
    
  } catch (error) {
    console.log('💥 ERROR:', error);
  }
}

// Run test
quickTest();