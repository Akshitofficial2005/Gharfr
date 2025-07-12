# 🚀 GHAR - ONE-CLICK STARTUP GUIDE

## **FIRST TIME SETUP (Run Once):**

### **Step 1: Double-click `SETUP_GHAR.bat`**
- Installs all dependencies
- Sets up database with real data
- Takes 3-5 minutes

## **DAILY USAGE:**

### **Step 1: Double-click `START_GHAR.bat`**
- Starts MongoDB, Backend, and Frontend
- Opens browser automatically
- Ready in 30 seconds!

### **Step 2: Use the App**
- **URL**: http://localhost:3000
- **Admin Login**: admin@gharapp.com / admin123
- **Owner Login**: owner1@gharapp.com / owner123

### **Step 3: Stop Services**
- Double-click `STOP_GHAR.bat` when done
- Or just close the command windows

## **WHAT EACH FILE DOES:**

### **📁 SETUP_GHAR.bat**
- First-time installation
- Installs npm packages
- Seeds database with real PGs
- Run once only

### **🚀 START_GHAR.bat**
- Daily startup script
- Starts all services
- Opens browser
- Use this every time

### **🛑 STOP_GHAR.bat**
- Stops all services
- Kills processes
- Clean shutdown

## **TROUBLESHOOTING:**

### **If MongoDB fails:**
- Install MongoDB locally OR
- Use MongoDB Atlas (cloud)
- Update connection string in backend/.env

### **If ports are busy:**
- Run STOP_GHAR.bat first
- Then run START_GHAR.bat

### **If setup fails:**
- Check internet connection
- Run as Administrator
- Ensure Node.js is installed

## **SYSTEM REQUIREMENTS:**

- ✅ **Node.js** (v16 or higher)
- ✅ **MongoDB** (local or cloud)
- ✅ **Windows** (batch files)
- ✅ **Internet** (for dependencies)

## **EXPECTED RESULT:**

```
✅ Backend running on http://localhost:5001
✅ Frontend running on http://localhost:3000
✅ MongoDB connected
✅ Real PG data loaded
✅ Authentication working
✅ All features functional
```

## **🎉 SUCCESS INDICATORS:**

- Browser opens to http://localhost:3000
- Home page shows real PGs
- Login works with test accounts
- Search returns database results
- No critical errors in console

**TOTAL STARTUP TIME: 30 SECONDS**
**GHAR IS READY TO USE! 🚀**