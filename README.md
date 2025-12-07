# 🔎 Universal Website Scraper (MVP)

A production-grade web scraper that extracts structured, section-aware JSON from any website — whether static, dynamic, or JS-rendered. Designed with a clean API, modular architecture, and a polished front-end viewer.

## 📸 UI Preview

### Home Interface
![Home Interface](./assets/ui-home.png)

### Extraction Output View
![Extraction Output View](./assets/ui-results.png)

### Section-Based JSON Viewer
![Section-Based JSON Viewer](./assets/ui-json.png)

## 🧩 Overview

The Universal Website Scraper provides:

- **Static HTML scraping** using `httpx` + `selectolax`
- **JS-rendered scraping** powered by `Playwright`
- **Automatic click-flow support** for:
  - Tabs
  - “Load more” buttons
  - Pagination & scrolling
- **Structured JSON generation** with section-based grouping
- **Built-in JSON viewer** for previewing, filtering, and downloading results
- **Noise filtering** to remove banners, overlays, and non-content elements

## 🧰 Technology Stack

| Layer | Tools |
|-------|-------|
| **Backend** | FastAPI, Python 3.10+, httpx, selectolax, Playwright |
| **Frontend** | React (Vite), Tailwind-based UI |
| **Package Managers** | uv (Python), npm (Node) |

## ⚙️ Installation

### Unix / MacOS

```bash
chmod +x run.sh
./run.sh
```

### Windows (Manual Setup)

```powershell
# Create environment
uv venv

# Activate
.venv\Scripts\activate

# Backend deps
uv pip install -r requirements.txt

# Playwright runtime
python -m playwright install chromium

# Frontend build
cd frontend
npm install
npm run build
cd ..

# Run server
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
```

Backend runs at: [http://localhost:8000](http://localhost:8000)

## 🌐 Test URLs

Try scraping these to validate functionality:

| URL | Type | Notes |
|-----|------|-------|
| [https://en.wikipedia.org/wiki/Artificial_intelligence](https://en.wikipedia.org/wiki/Artificial_intelligence) | Static + deep content | Long-form structured article |
| [https://vercel.com/](https://vercel.com/) | JS-rendered | Modern dynamic site |
| [https://news.ycombinator.com/](https://news.ycombinator.com/) | Minimal HTML | Well-structured list data |

## 🗂 Project Structure

```
lyftr/
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── routes/
│   │   ├── health.py
│   │   └── scrape.py
│   └── scraper/
│       ├── static_scraper.py
│       ├── js_scraper.py
│       ├── section_parser.py
│       └── scraper_service.py
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   └── dist/
├── assets/                  # Documentation images
├── run.sh
├── requirements.txt
├── README.md
├── design_notes.md
└── capabilities.json
```

## ⚠️ Known Limitations

1. **Scraper stays within the initial domain** (no cross-domain crawling)
2. **Websites with aggressive blocking** may load slowly or reject requests
3. **Authentication and login-protected screens** are not supported
4. **CAPTCHA-protected sites** will fail gracefully
