# 400 Bad Request Error Fix Guide

## Quick Solution

If you're experiencing 400 Bad Request errors when creating PG listings, follow these steps:

1. **Use the API Test Tool**: Visit https://gharfr.vercel.app/api-test.html
2. Go to the "Create PG" tab
3. Make sure your PG data follows this format:
   ```json
   {
     "name": "Your PG Name",
     "description": "Description of your PG",
     "location": { "city": "Mumbai" },
     "price": 12000,
     "totalRooms": 10,
     "availableRooms": 5,
     "contactNumber": "9876543210",
     "amenities": ["WiFi", "AC", "Food Included"],
     "images": ["https://example.com/image1.jpg"],
     "rules": ["No smoking", "No pets"]
   }
   ```
4. Click "Create PG" to test

## What's Happening?

The 400 error occurs because:

1. The frontend was sending data in a format different from what the backend expects
2. The `location` field needs to be an object with a `city` property, not a string
3. The price field should be named `price` not `pricePerMonth`

## Technical Details

The fix implemented in this update:

1. **Frontend Changes**:
   - Updated the CreatePG component to format data correctly
   - Added proper error handling for 400 Bad Request errors
   - Created an API test tool for debugging

2. **Backend Changes**:
   - Enhanced validation for required fields
   - Added better error messages
   - Improved handling of different data formats

## Testing Your Fix

1. Visit https://gharfr.vercel.app/api-test.html
2. Use the API Test Tool to:
   - Test your authentication token
   - Check API health
   - Try creating a PG with the correct format
   - Make custom API requests

## Still Having Issues?

If you continue to experience problems:

1. Check the browser console for detailed error messages
2. Make sure you're logged in with an owner or admin account
3. Verify that all required fields are provided
4. Try using the API Test Tool to diagnose the issue

## Need More Help?

Contact support with the following information:
- Your account email
- The exact error message from the browser console
- The PG data you're trying to submit