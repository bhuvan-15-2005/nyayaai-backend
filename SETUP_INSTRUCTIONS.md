# NyayaAI Setup Instructions

## Backend Setup (Django)

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment:**
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run migrations (IMPORTANT - Run this after pulling latest changes):**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create superuser (optional, for admin access):**
   ```bash
   python manage.py createsuperuser
   ```

6. **Start Django server:**
   ```bash
   python manage.py runserver
   ```

   The backend will run on `http://127.0.0.1:8000`

## Frontend Setup (React + Vite)

1. **Navigate to project root:**
   ```bash
   cd ..
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional, for AI features):**
   ```
   VITE_API_KEY=your_google_gemini_api_key_here
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

## Troubleshooting

### Reports not saving to database:

1. **Make sure Django server is running** on port 8000
2. **Run migrations** to update database schema:
   ```bash
   cd backend
   python manage.py makemigrations
   python manage.py migrate
   ```
3. **Check browser console** for any API errors
4. **Verify CORS settings** in `backend/nyaya_backend/settings.py`

### API Connection Issues:

- Ensure backend is running on `http://127.0.0.1:8000`
- Check that CORS_ALLOWED_ORIGINS includes your frontend URL
- Verify network tab in browser DevTools for request/response details

## Features Status

✅ **Working Features:**
- User Authentication (Login/Signup)
- Dashboard
- FIR Reports (Create, View, Delete)
- Civic Complaints (Create, View, Update Status)
- Legal Section Finder
- Case Law Finder
- Document Analyzer
- Constitution Explorer
- Rights Guides
- Legal Guide Chatbot (with mock mode)

## API Endpoints

- `GET /api/fir-reports/` - List all FIR reports
- `POST /api/fir-reports/` - Create new FIR report
- `DELETE /api/fir-reports/{id}/` - Delete FIR report
- `GET /api/civic-complaints/` - List all civic complaints
- `POST /api/civic-complaints/` - Create new civic complaint
- `PATCH /api/civic-complaints/{id}/` - Update civic complaint status

