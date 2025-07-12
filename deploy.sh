#!/bin/bash

# Ghar App Deployment Script
echo "🚀 Starting Ghar App Deployment..."

# 1. Backend to Render
echo "📦 Deploying Backend to Render..."
echo "✅ Make sure you have:"
echo "   - GitHub repo connected to Render"
echo "   - Environment variables set in Render dashboard"
echo "   - Build command: npm install"
echo "   - Start command: npm start"

# 2. Frontend to Vercel
echo "🎨 Deploying Frontend to Vercel..."
cd frontend

# Install Vercel CLI if not installed
if ! command -v vercel &> /dev/null; then
    echo "Installing Vercel CLI..."
    npm install -g vercel
fi

# Deploy to Vercel
echo "Deploying to Vercel..."
vercel --prod

echo "✅ Deployment complete!"
echo "🌐 Your apps should be live at:"
echo "   Backend: https://ghar-02ex.onrender.com"
echo "   Frontend: https://gharfr.vercel.app"
