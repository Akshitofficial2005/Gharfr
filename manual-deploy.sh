#!/bin/bash
# Manual Render Deployment Script

echo "🚀 Manual Backend Deployment to Render"

# Key backend changes needed:
echo "1. Add /auth/me endpoint to server-no-db.js"
echo "2. Update CORS to allow https://gharfr.vercel.app"
echo "3. Ensure JWT validation works correctly"

# The critical changes:
echo "
// Add this to auth routes:
authRouter.get('/me', authMiddleware, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// Update CORS config:
app.use(cors({
  origin: ['https://gharfr.vercel.app', 'http://localhost:3000', process.env.FRONTEND_URL].filter(Boolean),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
"

echo "✅ These changes will fix the 401 errors!"
echo "📝 Root cause: Expired JWT tokens need fresh login"
