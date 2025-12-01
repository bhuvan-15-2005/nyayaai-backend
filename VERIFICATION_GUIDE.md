# ✅ Data Flow Verification Guide

## 🔍 How to Verify Frontend → Backend → Database Flow

### Step 1: Start Both Servers

**Terminal 1 - Backend:**
```bash
cd backend
python manage.py runserver
```
You should see: `Starting development server at http://127.0.0.1:8000/`

**Terminal 2 - Frontend:**
```bash
npm run dev
```
You should see: `Local: http://localhost:5173/`

### Step 2: Test Backend Connection

Open browser: `http://127.0.0.1:8000/api/test/`

Expected response:
```json
{
  "status": "ok",
  "message": "Backend is connected and working",
  "database": {
    "fir_reports_count": 0,
    "civic_complaints_count": 0
  }
}
```

### Step 3: Submit a Test FIR Report

1. Login to frontend: `officer@nyaya.ai` / `Password123!`
2. Go to "FIR Reports"
3. Click "Log New FIR"
4. Fill the form:
   - Complainant Name: "Test User"
   - Police Station: "Test Station"
   - Incident Date: Today's date
   - Incident Description: "Test incident"
5. Click "Create FIR"

### Step 4: Check Logs

**In Django Console (Terminal 1), you should see:**
```
📥 [FIR] POST Request received: {'complainant_name': 'Test User', ...}
✅ [FIR] Created successfully: ID=1, Data={...}
```

**In Browser Console (F12), you should see:**
```
🚀 API Request: POST fir-reports/ {...}
✅ API Response: POST fir-reports/ {...}
✅ FIR created successfully: {...}
📥 Loading FIR reports from backend...
✅ Loaded 1 FIR reports: [...]
```

### Step 5: Verify in Database

**Option A: Check Django Admin**
1. Go to `http://127.0.0.1:8000/admin/`
2. Login (create superuser if needed: `python manage.py createsuperuser`)
3. Check "Fir reports" - you should see your test entry

**Option B: Check API Directly**
Open: `http://127.0.0.1:8000/api/fir-reports/`

You should see JSON array with your test entry:
```json
[
  {
    "id": 1,
    "complainant_name": "Test User",
    "station_name": "Test Station",
    ...
  }
]
```

**Option C: Django Shell**
```bash
cd backend
python manage.py shell
```
```python
from api.models import FirReport
FirReport.objects.all()
# Should show: <QuerySet [<FirReport: Test User - Test Station>]>
```

### Step 6: Test Civic Complaint

1. Go to "Report Civic Issue"
2. Fill the form and submit
3. Check logs (same as Step 4)
4. Verify in database (same as Step 5)

### Step 7: Test Chatbot

1. Go to "Legal Guide Chatbot"
2. Select a language (e.g., English)
3. Send a message: "Hello"
4. Check browser console:
   - `🤖 Chatbot request: {...}`
   - If API key is set: `🚀 Calling Gemini API...`
   - If no API key: `⚠️ Running in mock mode`

## 🐛 Troubleshooting

### Problem: No logs in Django console
**Solution:**
- Check if Django server is actually running
- Check if requests are reaching backend (Network tab in DevTools)
- Verify CORS settings

### Problem: Frontend shows error
**Check:**
1. Browser console (F12) for error details
2. Network tab for failed requests
3. Backend URL in `services/api.ts` is correct

### Problem: Data not appearing in database
**Check:**
1. Django console for validation errors
2. Run migrations: `python manage.py migrate`
3. Check database file exists: `backend/db.sqlite3`

### Problem: Chatbot not responding
**Check:**
1. `.env` file exists with `VITE_API_KEY`
2. Restart frontend after creating `.env`
3. Browser console for API key errors

## ✅ Success Indicators

- ✅ Django console shows request logs
- ✅ Browser console shows API request/response logs
- ✅ Data appears in Django admin
- ✅ Data appears when fetching via API
- ✅ Chatbot responds (mock or real API)
- ✅ Reports appear in frontend list after creation

## 📊 Expected Console Output

### Successful FIR Creation:
```
🚀 API Request: POST fir-reports/ {complainant_name: "Test", ...}
📥 [FIR] POST Request received: {...}
✅ [FIR] Created successfully: ID=1
✅ API Response: POST fir-reports/ {id: 1, ...}
✅ FIR created successfully: {id: 1, ...}
```

### Successful Chatbot Message:
```
💬 Sending message to chatbot: Hello
🤖 Chatbot request: {message: "Hello", hasApiKey: true, ...}
🚀 Calling Gemini API...
✅ Gemini API response received
💬 Received chatbot response: Namaste! 🙏...
```

---

**If all steps pass, your data flow is working correctly! 🎉**

