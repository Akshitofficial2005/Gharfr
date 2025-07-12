# 🚀 Advanced Features Integration Guide

## 🗺️ Google Maps Integration

### Setup (FREE TIER: $200/month credit)
1. **Google Cloud Console**: Create project at [console.cloud.google.com](https://console.cloud.google.com)
2. **Enable APIs**: Maps JavaScript API, Geocoding API, Places API
3. **Get API Key**: Create credentials → API Key
4. **Restrict Key**: Set HTTP referrers and API restrictions

### Usage
```tsx
import GoogleMapComponent from './components/GoogleMap';

<GoogleMapComponent 
  pgs={pgList} 
  onMarkerClick={(pg) => navigate(`/pg/${pg.id}`)} 
/>
```

### Cost Estimation
- **Map loads**: $7 per 1,000 loads (28,000 free/month)
- **Geocoding**: $5 per 1,000 requests (40,000 free/month)
- **Most PG platforms**: Stay within free tier initially

## 🔔 Push Notifications

### Setup
1. **Generate VAPID Keys**:
```bash
npx web-push generate-vapid-keys
```

2. **Initialize Service**:
```tsx
import { notificationService } from './services/notificationService';

// Request permission and subscribe
await notificationService.requestPermission();
await notificationService.subscribeToPush();
```

### Backend Integration
```typescript
import webpush from 'web-push';

webpush.setVapidDetails(
  'mailto:your-email@example.com',
  process.env.VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

// Send notification
webpush.sendNotification(subscription, JSON.stringify({
  title: 'Booking Confirmed',
  body: 'Your PG booking has been confirmed!'
}));
```

## 🔐 Social Login

### Google OAuth Setup
1. **Google Cloud Console**: Create OAuth 2.0 credentials
2. **Authorized origins**: Add your domain
3. **Wrap App**:
```tsx
import { GoogleOAuthProvider } from '@react-oauth/google';

<GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
  <App />
</GoogleOAuthProvider>
```

### Facebook Login Setup
1. **Facebook Developers**: Create app at [developers.facebook.com](https://developers.facebook.com)
2. **Add Facebook Login**: Configure valid OAuth redirect URIs
3. **Add SDK**:
```html
<script async defer crossorigin="anonymous" 
  src="https://connect.facebook.net/en_US/sdk.js"></script>
```

## 💬 Real-time Chat

### WebSocket Setup
```typescript
// Backend: Add to main server
import { setupChatWebSocket } from './routes/chat';

const server = app.listen(PORT);
setupChatWebSocket(server);
```

### Frontend Usage
```tsx
import ChatSystem from './components/ChatSystem';

const [showChat, setShowChat] = useState(false);

{showChat && (
  <ChatSystem 
    recipientId="owner123"
    recipientName="PG Owner"
    onClose={() => setShowChat(false)}
  />
)}
```

## 🔧 Installation Commands

### Frontend Dependencies
```bash
cd frontend
npm install @google-maps/react @react-oauth/google @types/google.maps
```

### Backend Dependencies
```bash
cd backend
npm install google-auth-library web-push ws @types/web-push @types/ws
```

## 🌟 Feature Usage Examples

### 1. PG Details with Map
```tsx
// In PGDetails.tsx
import GoogleMapComponent from '../components/GoogleMap';

<GoogleMapComponent 
  pgs={[currentPG]} 
  center={currentPG.location.coordinates}
/>
```

### 2. Booking Notifications
```tsx
// After successful booking
notificationService.showNotification('Booking Confirmed!', {
  body: `Your booking at ${pgName} is confirmed`,
  icon: '/logo192.png'
});
```

### 3. Owner-User Chat
```tsx
// In PGDetails.tsx
<button onClick={() => setShowChat(true)}>
  Chat with Owner
</button>

{showChat && (
  <ChatSystem 
    recipientId={pg.ownerId}
    recipientName={pg.ownerName}
    onClose={() => setShowChat(false)}
  />
)}
```

## 💰 Cost Breakdown

### Google Maps (Monthly)
- **Free Tier**: $200 credit
- **Small App**: $0-20/month
- **Medium App**: $50-200/month
- **Large App**: $200+/month

### Push Notifications
- **Free**: Browser-based notifications
- **Cost**: Server hosting only

### Social Login
- **Free**: Google & Facebook OAuth
- **Cost**: Development time only

### WebSocket Chat
- **Free**: Basic implementation
- **Cost**: Server resources for scaling

## 🚀 Production Deployment

### Environment Variables
```bash
# Frontend
REACT_APP_GOOGLE_MAPS_API_KEY=your_key
REACT_APP_GOOGLE_CLIENT_ID=your_client_id
REACT_APP_FACEBOOK_APP_ID=your_app_id

# Backend
GOOGLE_CLIENT_ID=your_client_id
VAPID_PUBLIC_KEY=your_vapid_public
VAPID_PRIVATE_KEY=your_vapid_private
```

### Security Considerations
- **API Key Restrictions**: Limit by domain/IP
- **OAuth Domains**: Whitelist production URLs
- **WebSocket Auth**: Validate JWT tokens
- **Rate Limiting**: Prevent abuse

## 📈 Scaling Considerations

### High Traffic Solutions
- **Maps**: Implement caching, lazy loading
- **Chat**: Use Redis for message storage
- **Notifications**: Queue system for bulk sends
- **OAuth**: Implement session management

---

**All features are now integrated and ready for production use!** 🎉