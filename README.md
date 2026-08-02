# Video to MP3 Converter SaaS 🚀

A modern, high-performance, responsive SaaS web application built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Node.js**, **Express**, and **FFmpeg**.

Convert video files (MP4, MOV, AVI, MKV, WEBM, FLV, WMV, M4V, 3GP) or social video URLs (TikTok, Instagram, Facebook, X, Vimeo, Twitch, Reddit, etc.) into crystal-clear MP3 audio files up to 320 kbps.

---

## 🌟 Key Features

1. **Upload Video File**:
   - Drag & Drop or Browse file selector
   - Supports files up to **2GB**
   - Supported Formats: `.mp4`, `.mov`, `.avi`, `.mkv`, `.webm`, `.flv`, `.wmv`, `.m4v`, `.3gp`

2. **Convert From URL**:
   - Paste public video links from **13+ platforms**: TikTok, Instagram, Facebook, X (Twitter), Vimeo, Twitch, Reddit, Snapchat, Dailymotion, Pinterest, LinkedIn, Threads, Bluesky.
   - Compliant policy: YouTube conversion is explicitly disabled.

3. **Bitrate Quality Selection**:
   - `128 kbps` (Compact)
   - `192 kbps` (Standard)
   - `256 kbps` (High Quality)
   - `320 kbps` (Extreme HD Studio Quality)

4. **Real-time Progress & Audio Preview**:
   - Live percentage tracker (Upload %, Fetch %, FFmpeg Audio Extraction %)
   - Estimated time remaining counter
   - Interactive HTML5 Audio Player for previewing converted tracks
   - Large one-click **Download MP3** button

5. **Admin Analytics Dashboard**:
   - Total & daily conversions counter
   - Live format distribution percentages
   - Top geographical origin traffic breakdown
   - Real-time temporary storage gauge meter (MB used)

6. **Monetization & SEO Ready**:
   - Reserved Google AdSense ad slots
   - Pro SaaS subscription modal
   - Buy Me a Coffee donation modal
   - Complete SEO meta tags, OpenGraph, Twitter Cards, JSON-LD Schema, `sitemap.xml`, and `robots.txt`

7. **Security & Cleanup**:
   - Automatic 1-hour temp file purge background daemon
   - Rate limiting via `express-rate-limit`
   - File type and size validation

---

## 🛠️ Project Architecture

```
webTool/
├── client/                 # Vite + React + TypeScript + Tailwind CSS Frontend
│   ├── public/
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── components/     # Navbar, Hero, Converter, ResultCard, AdminDashboard, etc.
│   │   ├── context/        # ThemeContext (Dark Mode support)
│   │   ├── types/          # Job, Bitrate, Stats types
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html          # SEO, OpenGraph, JSON-LD schema
│   ├── vite.config.ts
│   └── tailwind.config.js
├── server/                 # Express + TypeScript Backend
│   ├── src/
│   │   ├── routes/         # /api/upload, /api/convert, /api/convert-url, /api/stats
│   │   ├── services/       # FFmpeg service, URL extractor, Cleanup daemon
│   │   ├── middleware/     # Rate limiter
│   │   └── server.ts
│   ├── uploads/            # Temporary video store (Auto-purged after 1h)
│   └── outputs/            # Temporary MP3 store (Auto-purged after 1h)
├── package.json            # Root workspace package.json
└── README.md               # Setup & deployment guide
```

---

## 🚀 Quick Start Guide (Local Development)

### 1. Prerequisites
- **Node.js** v18+ and **npm** v9+ installed
- **FFmpeg** installed on your system path (verify with `ffmpeg -version`)

### 2. Installation
Run the following command in the project root directory:

```bash
# Install root, server, and client dependencies
npm run install:all
```

### 3. Launch Development Server
```bash
# Runs Express server (Port 5000) & Vite React app (Port 3000) concurrently
npm run dev
```

Open your browser and navigate to: **`http://localhost:3000`**

---

## 📡 API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/upload` | Multipart upload for video files up to 2GB |
| `POST` | `/api/convert` | Trigger FFmpeg conversion for uploaded video ID |
| `POST` | `/api/convert-url` | Download public video URL stream & convert to MP3 |
| `GET` | `/api/status/:id` | Fetch conversion job progress, state, and metadata |
| `GET` | `/api/download/:id` | Download converted `.mp3` audio file |
| `GET` | `/api/stats` | System analytics for the Admin Dashboard |

---

## 🚢 Production Deployment Instructions

### Building for Production
```bash
# Builds backend TypeScript and Vite production bundle
npm run build
```

### Running in Production (PM2 / Docker / Node)
```bash
# Start backend server
npm start
```

### Nginx Reverse Proxy Configuration Example
```nginx
server {
    listen 80;
    server_name videotomp3converter.com;

    location / {
        root /path/to/webTool/client/dist;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        client_max_body_size 2048M;
    }
}
```
