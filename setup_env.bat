@echo off
echo Creating .env file...
(
echo VITE_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
echo GEMINI_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
) > .env
echo .env file created successfully!
echo.
echo Next steps:
echo 1. Run migrations: cd backend ^&^& python manage.py makemigrations ^&^& python manage.py migrate
echo 2. Start backend: cd backend ^&^& python manage.py runserver
echo 3. Start frontend: npm run dev

