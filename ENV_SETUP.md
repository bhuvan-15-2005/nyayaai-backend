# Environment Setup

## Create .env file in project root

Create a file named `.env` in the project root directory with the following content:

```
VITE_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
GEMINI_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
```

**Important:** 
- The `.env` file should be in the same directory as `package.json`
- Do NOT commit this file to git (it should be in .gitignore)
- Restart the dev server after creating/updating the .env file

## Quick Setup Commands

### Windows (PowerShell):
```powershell
echo "VITE_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y" > .env
echo "GEMINI_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y" >> .env
```

### Mac/Linux:
```bash
cat > .env << EOF
VITE_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
GEMINI_API_KEY=AIzaSyAQDDol_hg_PsNo7onGrdFM0y1iwRtBE9Y
EOF
```

