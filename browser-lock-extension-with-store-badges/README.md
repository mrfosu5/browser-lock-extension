# 🔒 Browser Lock Extension

[![Download Latest Release](https://img.shields.io/github/v/release/mrfosu5/browser-lock-extension?label=Download&style=for-the-badge)](https://github.com/mrfosu5/browser-lock-extension/releases/latest)

A lightweight **browser security extension** that automatically locks all your tabs after a set period of inactivity.  
Perfect for protecting your browsing session when you step away from your computer.

![Browser Lock Screenshot](docs/screenshot-lock.png)

---

## 📥 Download

➡ **[Download the latest release ZIP here](https://github.com/mrfosu5/browser-lock-extension/releases/latest)**  
Then unzip and load it into Chrome/Edge/Brave/Opera via `chrome://extensions` → **Load unpacked**.

## 🌐 Install from Browser Stores

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install-blue?logo=google-chrome&logoColor=white&style=for-the-badge)](CHROME_WEB_STORE_LINK_HERE)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox%20Add--ons-Install-orange?logo=firefox-browser&logoColor=white&style=for-the-badge)](FIREFOX_AMO_LINK_HERE)
[![Edge Add-ons](https://img.shields.io/badge/Microsoft%20Edge%20Add--ons-Install-0078D7?logo=microsoft-edge&logoColor=white&style=for-the-badge)](EDGE_ADDONS_[https://microsoftedge.microsoft.com/addons/detail/browser-lock-extension/afamppgpkaoacmncochcnbdjffjdbkmo])

---

## ✨ Features

- **Auto-lock after inactivity** — configurable timer (in minutes)
- **Manual Lock/Unlock** — instantly secure all open tabs
- **Custom Unlock Code** — set your own password
- **Locks new tabs** opened while in locked mode
- **Lightweight** — works offline, no external services
- **MV3 Compatible** — works in Chrome, Edge, Brave, Opera, and Firefox (with minimal tweaks)

---

## 📂 Folder Structure

```
browser-lock-extension/
│
├── manifest.json
├── background.js
├── inactivity.js
├── popup.html
├── popup.js
├── lock.html
├── lock.css
├── lock.js
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

---

## 🚀 Installation (Developer Mode)

### Chrome / Edge / Brave / Opera
1. Clone or [download this repo](https://github.com/mrfosu5/browser-lock-extension/archive/refs/heads/main.zip).
2. Open your browser and go to:
   ```
   chrome://extensions/
   ```
3. Enable **Developer mode** (top right corner).
4. Click **Load unpacked** and select the `browser-lock-extension` folder.

---

## ⚙️ Usage

1. Click the extension icon to open the popup.
2. **Set your unlock code** (default is `1234` until changed).
3. **Set auto-lock timer** in minutes.
4. Lock manually or let the timer do it automatically.
5. When locked, enter your code to restore all tabs.

---

## 🖼 Screenshots

| Lock Screen | Popup Menu |
|-------------|------------|
| ![Lock Screen](docs/screenshot-lock.png) | ![Popup](docs/screenshot-popup.png) |

---

## 🌍 Publishing Guide

| Browser | Status |
|---------|--------|
| Chrome Web Store | 🚧 Pending Submission |
| Firefox Add-ons  | 🚧 Pending Submission |
| Microsoft Edge Add-ons | 🚧 Pending Submission |

---

## 📜 License
MIT License — feel free to modify and distribute.

---

## 👨‍💻 Author
**Your Name**  
GitHub: [@mrfosu5](https://github.com/mrfosu5)
