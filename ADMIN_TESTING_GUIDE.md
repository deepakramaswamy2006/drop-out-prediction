# Admin Panel Testing Guide

## 🚀 Step 1: Start All Servers

### Terminal 1 - Express Server (Port 3000)
```bash
cd Servers/Express_Server
npm install
npm start
```

### Terminal 2 - Django Server (Port 8000)
```bash
cd Servers/DRF_Server
pip install -r requirements.txt
python manage.py runserver
```

### Terminal 3 - React Frontend (Port 3001)
```bash
cd Client
npm install
npm start
```

## 🔐 Step 2: Login as Admin

**URL:** http://localhost:3001/login

**Credentials:**
- Email: `admin@test.com`
- Password: `admin123`

## 📋 Step 3: Admin Features to Test

### 1. Dashboard (Home)
- View overall statistics
- Check dropout rates
- View charts and graphs

### 2. Area Management
**Menu: Add Domain**
- Add State
- Add District
- Add Taluka
- Add City

**Test:** Try adding a new state/district/city

### 3. School Management
**Menu: School Details**
- View all schools
- Search schools
- Filter by location

### 4. Student Management
**Menu: Active Students**
- View all active students
- Search students
- Export data

**Menu: Dropout Students**
- View dropout students
- Check dropout reasons
- Analyze patterns

### 5. Analysis & Reports
**Menu: Analysis**
- Gender-wise analysis
- Caste-wise analysis
- Income-wise analysis
- Reason-wise analysis
- Area-wise analysis

**Menu: Overall Analysis**
- Comprehensive reports
- Multiple filters

**Menu: India Map**
- Visual state-wise dropout data

**Menu: Top Analysis**
- Top 5 dropout reasons
- Top 5 states with dropouts
- Top schools

### 6. Dropout Reasons
**Menu: Add Reason**
- Add new dropout reasons
- Manage existing reasons

### 7. Resources & Remedies
**Menu: Add Resources**
- Add scholarship information
- Add counseling resources
- Add support programs

**Menu: Remedies**
- View all remedies
- Manage interventions

### 8. State-wise Analysis
**Menu: Statewise Dropout Analysis**
- Compare states
- View dropout ratios

## ✅ Quick Test Checklist

- [ ] Login successful
- [ ] Dashboard loads with data
- [ ] Can view students list
- [ ] Can view schools list
- [ ] Charts/graphs display correctly
- [ ] Can add new state/district/city
- [ ] Can add dropout reasons
- [ ] Analysis pages load
- [ ] Maps display correctly
- [ ] Can export data

## 🐛 Common Issues & Solutions

### Issue 1: "Invalid Credentials"
**Solution:** Use admin@test.com / admin123

### Issue 2: "Cannot connect to server"
**Solution:** Ensure all 3 servers are running

### Issue 3: "No data showing"
**Solution:** Database might be empty. Add sample data first.

### Issue 4: Charts not loading
**Solution:** Check browser console for errors

## 📊 Sample Data to Add

### Add a State:
- Name: Maharashtra
- Code: MH

### Add a District:
- State: Maharashtra
- District: Pune

### Add a School:
- Name: Test High School
- Location: Pune, Maharashtra
- Medium: English
- Type: Government

### Add a Student:
- Use the "Add Student" form or upload Excel

## 🔍 Testing Each Feature

### Test 1: View Dashboard
1. Login as admin
2. Should see statistics cards
3. Should see charts

### Test 2: Add Location
1. Go to "Add State"
2. Enter state name
3. Click Submit
4. Verify in dropdown

### Test 3: View Students
1. Go to "Active Students"
2. Should see student list
3. Try search/filter

### Test 4: View Analysis
1. Go to "Analysis"
2. Select filters
3. View charts
4. Check data accuracy

### Test 5: Add Resources
1. Go to "Add Resources"
2. Add scholarship info
3. Save and verify

## 📝 Notes
- All changes are saved to MongoDB
- Email notifications are sent for new users
- ML predictions run on Django server (port 8000)
- Frontend runs on port 3001
- Backend API runs on port 3000
