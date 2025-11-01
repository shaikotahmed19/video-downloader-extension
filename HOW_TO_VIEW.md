# 🚀 How to View/Test Your Extension

Quick guide to get your extension running in Chrome.

---

## ⚡ Quick Start (3 Steps)

### Step 1: Create Icons (2 minutes)

**Option A: Using the Icon Generator (RECOMMENDED)**

1. **Open the icon generator:**
   ```
   Double-click on: create-icons.html
   ```
   (Or right-click → "Open with" → Chrome)

2. **Download icons:**
   - You'll see 3 preview icons in the browser
   - Click the big green **"📥 Download All Icons"** button
   - This will download 3 PNG files

3. **Move icons to folder:**
   - Look in your Downloads folder
   - Find: `icon16.png`, `icon48.png`, `icon128.png`
   - **Cut** these files
   - **Paste** them into the `icons` folder
   - Files should be at: `icons/icon16.png`, `icons/icon48.png`, `icons/icon128.png`

**Option B: Temporary SVG Icons (for testing only)**

If you want to test quickly without creating PNG icons:

1. Run this command:
   ```bash
   node create-icons-node.js
   ```
   (Creates SVG icons - Chrome will show them but Web Store requires PNG)

---

### Step 2: Load Extension in Chrome

1. **Open Chrome Extensions Page:**
   ```
   chrome://extensions/
   ```
   (Copy-paste this in Chrome's address bar)

2. **Enable Developer Mode:**
   - Look at the **top-right corner**
   - Toggle **"Developer mode"** to ON (blue)

3. **Load Your Extension:**
   - Click **"Load unpacked"** button
   - Navigate to your `video-downloader-extension` folder
   - Click **"Select Folder"** (or just press Enter)

4. **Extension Loaded!** ✅
   - You should see your extension in the list
   - Look for "Social Video Downloader"

---

### Step 3: Test the Extension

#### Test on Facebook:

1. **Open Facebook:**
   - Go to: https://www.facebook.com
   - Login (if needed)

2. **Find a video:**
   - Click on any video post (not photos or text)
   - Let it play briefly

3. **Use extension:**
   - Click the **extension icon** in Chrome toolbar (top-right)
   - You should see: "Detected: Facebook"
   - Video info should appear
   - Click **"Download Video"** button

4. **Check download:**
   - Open Downloads folder
   - Your video should be there! 🎉

#### Test on Instagram:

1. **Open Instagram:**
   - Go to: https://www.instagram.com
   - Login (if needed)

2. **Find a video:**
   - Click on any video post or reel
   - Let it load

3. **Use extension:**
   - Click the **extension icon** in Chrome toolbar
   - You should see: "Detected: Instagram"
   - Video info should appear
   - Click **"Download Video"** button

4. **Check download:**
   - Open Downloads folder
   - Your video should be there! 🎉

---

## 🔍 Where to Find the Extension

### Extension Icon Location:

**Chrome Toolbar:**
- Look at the **top-right** of Chrome
- You'll see the extension icon (looks like a gray puzzle piece if no custom icon)
- Click to open popup

**Extension Management:**
- Go to: `chrome://extensions/`
- You'll see your extension listed
- You can:
  - Click **details** to manage it
  - Toggle it **on/off**
  - Reload it
  - Remove it

---

## 🐛 Troubleshooting

### "Icons are missing" Error

**Problem:** Extension has gray blank icon  
**Solution:**
1. Open `create-icons.html` in Chrome
2. Click "Download All Icons"
3. Move 3 PNG files to `icons` folder
4. Reload extension in `chrome://extensions/`

### "Can't load extension"

**Problem:** Error when loading  
**Solution:**
1. Make sure you selected the correct folder
2. Check that `manifest.json` exists in the root
3. Try reloading the extension

### "No video detected"

**Problem:** Popup says no video  
**Solution:**
1. Make sure you're on a **video post** (not photo/text)
2. Let the page fully load
3. Click **"Refresh"** button in popup
4. Try a different video

### "Download failed"

**Problem:** Can't download  
**Solution:**
1. Check internet connection
2. Try clicking "Refresh" then "Download" again
3. Try a different video
4. Some videos are protected and won't download

---

## 🎯 Visual Guide

### Step-by-Step Screenshots:

**1. Icon Generator Page:**
```
You should see:
┌─────────────────────────────┐
│   🎨 Icon Generator         │
│   ──────────────────────    │
│                             │
│   [16x16]  [48x48]  [128x128]│
│                             │
│   [Download All Icons]      │
└─────────────────────────────┘
```

**2. Chrome Extensions Page:**
```
chrome://extensions/
┌─────────────────────────────┐
│ [Developer mode] ☑ ON       │
│                             │
│ [Load unpacked]             │
│                             │
│ Your Extensions:            │
│ ┌─────────────────────┐    │
│ │ Social Video        │    │
│ │ Downloader          │    │
│ │ ✅ Enabled          │    │
│ └─────────────────────┘    │
└─────────────────────────────┘
```

**3. Extension Popup:**
```
Click extension icon → popup opens:
┌─────────────────────────┐
│  🎥 Video Downloader    │
├─────────────────────────┤
│ Detected: Facebook      │
│                         │
│ ╔═══════════════════╗   │
│ ║   Video Preview   ║   │
│ ╚═══════════════════╝   │
│                         │
│ Video Title             │
│ Quality: Best Available │
│                         │
│ [📥 Download Video]     │
│ [🔄 Refresh]            │
└─────────────────────────┘
```

---

## 🎬 Quick Test Video Walkthrough

**Complete the following sequence:**

1. ✅ Create icons using `create-icons.html`
2. ✅ Load extension in `chrome://extensions/`
3. ✅ Find Facebook or Instagram video
4. ✅ Click extension icon
5. ✅ Click "Download Video"
6. ✅ Check Downloads folder
7. ✅ SUCCESS! 🎉

---

## 📝 Command Summary

### For Windows:
```bash
# Navigate to project
cd D:\_Work\MyProject\video-downloader-extension

# Open icon generator
start create-icons.html

# After downloading icons, you're done!
# Just load in Chrome extensions page
```

### For Mac/Linux:
```bash
# Navigate to project
cd ~/path/to/video-downloader-extension

# Open icon generator
open create-icons.html
# or
xdg-open create-icons.html

# Load in Chrome extensions page
```

---

## ✅ Success Indicators

**You know it's working when:**

- ✅ Extension appears in Chrome toolbar
- ✅ Popup opens when you click icon
- ✅ "Detected: Facebook" or "Detected: Instagram" shows
- ✅ Video info appears
- ✅ Download button is clickable
- ✅ Video downloads successfully

---

## 🆘 Still Having Issues?

### Quick Diagnostic Checklist:

- [ ] Did you create icons? (Open `create-icons.html`)
- [ ] Are icons in `icons/` folder? (3 PNG files)
- [ ] Did you enable Developer mode?
- [ ] Did you select the correct folder?
- [ ] Did you reload the extension after adding icons?
- [ ] Are you on a video post (not photo/text)?
- [ ] Did you click the extension icon in toolbar?

### Get Help:

1. **Check console for errors:**
   - Right-click extension icon → "Inspect popup"
   - Press F12 on Facebook/Instagram page
   - Look for red errors

2. **Read documentation:**
   - See `INSTALLATION_GUIDE.md`
   - See `README_EXTENSION.md`

3. **Reinstall:**
   - Remove extension from `chrome://extensions/`
   - Reload it again

---

## 🎉 Next Steps After Viewing

Once you see the extension working:

1. **Test thoroughly:**
   - Try different videos
   - Test on both platforms
   - Check error handling

2. **Prepare for submission:**
   - Read `START_HERE.md`
   - Follow `SUBMISSION_CHECKLIST.md`
   - Create proper PNG icons
   - Take screenshots

3. **Submit to Chrome Web Store:**
   - Complete store listing
   - Add privacy declarations
   - Submit for review

---

**Summary:** Create icons → Load in Chrome → Test on Facebook/Instagram → Success! 🚀

**Need help?** Check `INSTALLATION_GUIDE.md` for more details!

