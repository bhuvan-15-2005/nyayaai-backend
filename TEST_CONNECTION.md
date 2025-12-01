# 🔍 Testing Backend Connection & Data Flow

## Step 1: Test Backend Connection

Open your browser and go to:
```
http://127.0.0.1:8000/api/test/
```

You should see:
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

## Step 2: Check Backend Logs

When you submit a form, you should see in the Django console:
```
📥 [FIR] POST Request received: {...}
✅ [FIR] Created successfully: ID=1, Data={...}
```

OR

```
📥 [CIVIC] POST Request received: {...}
✅ [CIVIC] Created successfully: ID=1, Data={...}
```

## Step 3: Check Frontend Console

Open browser DevTools (F12) and check Console tab. You should see:
```
🚀 API Request: POST fir-reports/ {...}
✅ API Response: POST fir-reports/ {...}
✅ FIR created successfully: {...}
```

## Step 4: Verify Data in Database

### Option A: Django Admin
1. Go to `http://127.0.0.1:8000/admin/`
2. Login with superuser credentials
3. Check "Fir reports" and "Civic complaints" sections

### Option B: Django Shell
```bash
cd backend
python manage.py shell
```

```python
from api.models import FirReport, CivicComplaint

# Check FIR Reports
print("FIR Reports:", FirReport.objects.count())
for fir in FirReport.objects.all():
    print(f"  - ID: {fir.id}, Name: {fir.complainant_name}, Station: {fir.station_name}")

# Check Civic Complaints
print("\nCivic Complaints:", CivicComplaint.objects.count())
for complaint in CivicComplaint.objects.all():
    print(f"  - ID: {complaint.id}, Type: {complaint.complaint_type}, Location: {complaint.location}")
```

### Option C: API Endpoints
- `http://127.0.0.1:8000/api/fir-reports/` - Should return JSON array
- `http://127.0.0.1:8000/api/civic-complaints/` - Should return JSON array

## Step 5: Test Chatbot

1. Open browser console (F12)
2. Go to Legal Guide Chatbot
3. Send a message
4. Check console for:
   - `🤖 Chatbot request: {...}`
   - `🚀 Calling Gemini API...` (if API key is set)
   - `✅ Gemini API response received` (if API key is set)
   - OR `⚠️ Running in mock mode` (if no API key)

## Troubleshooting

### ❌ No logs in Django console?
- Check if Django server is running
- Check if requests are reaching the backend (check Network tab)

### ❌ Frontend shows error?
- Check browser console for detailed error
- Check Network tab for failed requests
- Verify backend URL is correct: `http://127.0.0.1:8000/api/`

### ❌ Data not saving?
- Check Django console for validation errors
- Check browser console for API errors
- Verify migrations ran: `python manage.py migrate`

### ❌ Chatbot not working?
- Check if `.env` file exists with `VITE_API_KEY`
- Restart frontend dev server after creating `.env`
- Check browser console for API key errors

