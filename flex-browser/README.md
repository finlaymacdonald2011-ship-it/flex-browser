# 🌐 Flex Browser
### Full web proxy browser powered by Ultraviolet

---

## ⚡ Quick Start (3 steps)

### 1. Install Node.js
Download from https://nodejs.org — install the **LTS** version.

### 2. Install dependencies
Open a terminal in this folder and run:
```
npm install
```
This downloads Ultraviolet, the Bare server, and all required packages.
*(Takes ~1-2 minutes the first time)*

### 3. Start the browser
```
npm start
```
Then open your browser and go to:
```
http://localhost:8080
```

That's it! You now have a fully working web proxy browser. 🎉

---

## 🔑 How it works

```
Your browser → Flex UI (index.html)
                    ↓
              Ultraviolet SW (service worker intercepts requests)
                    ↓
              Bare Server (/bare/) — relays HTTP requests
                    ↓
              The actual website (Google, YouTube, etc.)
```

- **Ultraviolet** is a service-worker proxy that rewrites and intercepts all web requests
- **Bare Server** is a Node.js backend that forwards your requests to the real internet
- **Wisp** handles WebSocket connections (used for real-time sites)
- All traffic is proxied — no iframe restrictions, no blocked content

---

## 🎮 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+T` | New Tab |
| `Ctrl+W` | Close Tab |
| `Ctrl+L` | Focus URL bar |
| `Ctrl+R` or `F5` | Refresh |
| `Ctrl+D` | Bookmark page |
| `Ctrl+H` | History |
| `Ctrl+,` | Settings |
| `Ctrl+F` | Find in page |
| `Ctrl+←/→` | Back / Forward |
| `Ctrl+1/2/3` | Switch tabs |

---

## ⚙️ Changing the port

Edit `server.js`, line 6:
```js
const PORT = process.env.PORT || 8080;
```
Or run with: `PORT=3000 npm start`

---

## 🚀 Features

- ✅ Full web browsing via Ultraviolet proxy (bypasses X-Frame-Options, CSP, etc.)
- ✅ Multi-tab browsing with per-tab history
- ✅ Smart URL bar with autocomplete
- ✅ Ad & tracker blocking simulation
- ✅ HTTPS upgrade enforcement
- ✅ Bookmarks with bookmarks bar
- ✅ History panel
- ✅ Security panel
- ✅ Dark/Light/System theme
- ✅ 5 accent colors
- ✅ Persistent storage (localStorage)
- ✅ Keyboard shortcuts

---

## 🛠 Troubleshooting

**"Proxy engine not ready"** — Wait a few seconds for the service worker to register, then try again.

**Site not loading** — Try refreshing with `Ctrl+R`. Some sites may still block proxy access.

**Port already in use** — Change the PORT as described above.

**Firefox issues** — Use Chrome/Chromium for best compatibility with the service worker proxy.

---

## 📁 File structure

```
flex-browser/
├── server.js          ← Node.js backend (Bare + Wisp + Express)
├── package.json       ← Dependencies
├── static/
│   ├── index.html     ← Flex Browser UI
│   ├── uv/
│   │   └── uv.config.js  ← Ultraviolet config
│   └── sw/
│       └── register.js   ← SW registration helper
└── README.md
```

*(After `npm install`, a `node_modules/` folder is created with all proxy engine files)*
