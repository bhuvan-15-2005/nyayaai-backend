# 🚀 Quick Start Guide - NyayaAI

## Step 1: Create Environment File

**Create `.env` file in project root** (same folder as `package.json`):

```env
VITE_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
GEMINI_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
```

### Quick Command (Windows PowerShell):
```powershell
@"
VITE_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
GEMINI_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
"@ | Out-File -FilePath .env -Encoding utf8
```

### Quick Command (Mac/Linux):
```bash
cat > .env << EOF
VITE_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
GEMINI_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
EOF
```

## Step 2: Setup Backend (Django)

```bash
# Navigate to backend
cd backend

# Create virtual environment (if not exists)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations (CRITICAL - Must run this!)
python manage.py makemigrations
python manage.py migrate

# Start Django server
python manage.py runserver
```

✅ Backend should now be running on `http://127.0.0.1:8000`

## Step 3: Setup Frontend (React + Vite)

**Open a NEW terminal window** (keep backend running):

```bash
# Navigate to project root
cd C:\Users\Kavya Gowda\Desktop\nyayaai-–-multilingual-legal-assistant1

# Install dependencies (if not done)
npm install

# Start frontend dev server
npm run dev
```

✅ Frontend should now be running on `http://localhost:5173`

## Step 4: Test the Application

1. **Open browser**: Go to `http://localhost:5173`
2. **Login**: 
   - Email: `officer@nyaya.ai`
   - Password: `Password123!`
3. **Test FIR Report**:
   - Go to "FIR Reports"
   - Click "Log New FIR"
   - Fill the form and submit
   - Check if it appears in the list
4. **Test Civic Complaint**:
   - Go to "Report Civic Issue"
   - Fill the form and submit
   - Go to "View Reports" to see it

## Step 5: Verify Data in Database

```bash
# In backend directory, open Django shell
python manage.py shell
```

```python
from api.models import FirReport, CivicComplaint

# Check FIR Reports
print("FIR Reports:", FirReport.objects.count())
for fir in FirReport.objects.all():
    print(f"- {fir.complainant_name} at {fir.station_name}")

# Check Civic Complaints
print("\nCivic Complaints:", CivicComplaint.objects.count())
for complaint in CivicComplaint.objects.all():
    print(f"- {complaint.complaint_type} at {complaint.location}")
```

## Troubleshooting

### ❌ Reports not saving?

1. **Check Django server is running** on port 8000
2. **Run migrations**:
   ```bash
   cd backend
   python manage.py makemigrations
   python manage.py migrate
   ```
3. **Check browser console** (F12) for errors
4. **Check network tab** in DevTools to see API requests

### ❌ API Connection Failed?

1. Verify backend URL in `services/api.ts` is `http://127.0.0.1:8000/api/`
2. Check CORS settings in `backend/nyaya_backend/settings.py`
3. Ensure both servers are running

### ❌ AI Chatbot not working?

1. Verify `.env` file exists with `VITE_API_KEY`
2. Restart frontend dev server after creating `.env`
3. Check browser console for API key errors

## ✅ Success Indicators

- ✅ Backend shows "Starting development server at http://127.0.0.1:8000"
- ✅ Frontend shows "Local: http://localhost:5173"
- ✅ Can login successfully
- ✅ FIR reports appear in list after creation
- ✅ Civic complaints appear in "View Reports"
- ✅ AI chatbot responds (not just mock mode)

## 🎯 All Features Working

- ✅ User Authentication
- ✅ Dashboard
- ✅ FIR Reports (Create, View, Delete) → **Saves to Database**
- ✅ Civic Complaints (Create, View, Update) → **Saves to Database**
- ✅ Legal Section Finder (with Gemini AI)
- ✅ Case Law Finder (with Gemini AI)
- ✅ Document Analyzer (with Gemini AI)
- ✅ Constitution Explorer
- ✅ Rights Guides
- ✅ Legal Guide Chatbot (with Gemini AI)

---

**Need Help?** Check the browser console (F12) and Django server logs for detailed error messages.

