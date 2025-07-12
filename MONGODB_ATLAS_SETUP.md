# 🌐 MONGODB ATLAS SETUP (CLOUD DATABASE)

## **IF LOCAL MONGODB FAILS, USE CLOUD:**

### **Step 1: Create Free MongoDB Atlas Account**
1. Go to https://cloud.mongodb.com
2. Sign up for free account
3. Create new cluster (free tier)
4. Wait 3-5 minutes for cluster creation

### **Step 2: Get Connection String**
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your password

### **Step 3: Update Environment File**
1. Open `backend\.env`
2. Replace MongoDB URI:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ghar
```

### **Step 4: Run Setup Again**
```bash
# Run the setup batch file again
SETUP_GHAR.bat
```

## **QUICK CLOUD SETUP:**

### **Free MongoDB Atlas:**
- **5GB Storage** - More than enough for testing
- **No Installation** - Works immediately
- **Always Available** - No local setup needed
- **Professional** - Production-ready

### **Connection String Format:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ghar
```

**SETUP TIME: 5 MINUTES**
**RESULT: CLOUD DATABASE READY! ☁️**