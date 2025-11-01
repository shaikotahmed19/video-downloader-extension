# Installation Guide - Social Video Downloader Extension

Quick guide to get your video downloader extension up and running.

## ⚡ Quick Start (5 minutes)

### Step 1: Create Icons

**Option A: Using the Icon Generator (Easiest)**
1. Open `create-icons.html` in your browser
2. Click "📥 Download All Icons"
3. Move the 3 downloaded PNG files to the `icons/` folder
4. Done!

**Option B: Custom Icons**
1. Follow guidelines in `icons/README.md`
2. Create icons: 16x16, 48x48, 128x128 pixels
3. Save as PNG files in `icons/` folder

### Step 2: Load Extension in Chrome

1. Open Google Chrome
2. Go to `chrome://extensions/`
3. Turn on **"Developer mode"** (toggle in top-right)
4. Click **"Load unpacked"**
5. Select the `video-downloader-extension` folder
6. Extension is now installed! ✅

### Step 3: Test It Out

1. Go to Facebook: https://www.facebook.com (open any video post)
2. Or go to Instagram: https://www.instagram.com (open any video post/reel)
3. Click the extension icon in your browser toolbar
4. Click "Download Video"
5. Check your Downloads folder!

---

## 📋 Complete File Checklist

Make sure you have these files:

### Core Extension Files
- ✅ `manifest.json` - Extension configuration
- ✅ `popup.html` - Popup UI
- ✅ `popup.css` - Popup styles
- ✅ `popup.js` - Popup logic
- ✅ `background.js` - Service worker
- ✅ `content-facebook.js` - Facebook detection
- ✅ `content-instagram.js` - Instagram detection

### Icons (Required!)
- ✅ `icons/icon16.png` - 16x16 pixels
- ✅ `icons/icon48.png` - 48x48 pixels
- ✅ `icons/icon128.png` - 128x128 pixels

### Documentation
- `README_EXTENSION.md` - Extension documentation
- `create-icons.html` - Icon generator
- Chrome Web Store submission docs

---

## 🎯 First-Time Setup

### If Icons Are Missing

**Error:** Extension shows gray/blank icon  
**Fix:** Create icons using `create-icons.html`

### If Extension Won't Load

**Error:** "Manifest file is missing or unreadable"  
**Fix:** Make sure you select the correct folder (the one containing `manifest.json`)

**Error:** "Could not load manifest"  
**Fix:** Check that `manifest.json` is valid JSON

---

## 🔍 Testing Your Extension

### Test on Facebook

1. Visit: https://www.facebook.com
2. Find any video post
3. Click extension icon
4. Should show: "Detected: Facebook"
5. Video info should appear
6. Click "Download Video"
7. Check Downloads folder

### Test on Instagram

1. Visit: https://www.instagram.com
2. Find any video post/reel
3. Click extension icon
4. Should show: "Detected: Instagram"
5. Video info should appear
6. Click "Download Video"
7. Check Downloads folder

### Debugging Tips

**Open Popup Console:**
- Right-click extension icon → "Inspect popup"
- Check console for errors

**Open Content Script Console:**
- Go to Facebook/Instagram page
- Press F12 (DevTools)
- Check Console tab

**Open Background Console:**
- Go to `chrome://extensions/`
- Find your extension
- Click "service worker" link

---

## 🐛 Troubleshooting

### "No video detected"

**Try these:**
1. Refresh the page
2. Make sure you're on a video post (not photo/text)
3. Click "Refresh" button in popup
4. Try a different video post
5. Check console for errors

**Common Issues:**
- On wrong page (not a video post)
- Page still loading (wait a few seconds)
- Video format not supported

### "Download failed"

**Try these:**
1. Check internet connection
2. Click "Refresh" in popup, try again
3. Try a different video
4. Check Chrome download settings
5. Clear browser cache

**Common Issues:**
- Video is DRM-protected
- Network error
- Chrome download blocked
- File permissions issue

### Extension icon not showing

**Fix:**
1. Make sure icons exist in `icons/` folder
2. Reload extension in `chrome://extensions/`
3. Check icon filenames match: `icon16.png`, `icon48.png`, `icon128.png`
4. Icons should be PNG format

### Popup blank or broken

**Fix:**
1. Right-click icon → "Inspect popup"
2. Check console for errors
3. Reload extension
4. Check that all files are in correct locations

---

## 📁 Expected Folder Structure

```
video-downloader-extension/
├── manifest.json                ✅ Core config
├── popup.html                   ✅ Popup UI
├── popup.css                    ✅ Styles
├── popup.js                     ✅ Popup logic
├── background.js                ✅ Service worker
├── content-facebook.js          ✅ Facebook script
├── content-instagram.js         ✅ Instagram script
├── create-icons.html            ✅ Icon tool
├── icons/                       📁 Icons folder
│   ├── icon16.png              ⚠️ You need to create this
│   ├── icon48.png              ⚠️ You need to create this
│   ├── icon128.png             ⚠️ You need to create this
│   └── README.md
├── README_EXTENSION.md          📖 Main docs
├── INSTALLATION_GUIDE.md        📖 This file
└── [Other docs...]
```

---

## ✅ Post-Installation Checklist

After loading the extension:

- [ ] Icons display correctly
- [ ] Popup opens when clicking icon
- [ ] Works on Facebook video posts
- [ ] Works on Instagram video posts
- [ ] Download button functions
- [ ] Videos save to Downloads folder
- [ ] No console errors

---

## 🚀 Next Steps

### 1. Test Thoroughly
- Try different video types
- Test on different Facebook/Instagram pages
- Check for any errors

### 2. Prepare for Submission
- Read `START_HERE.md`
- Follow `SUBMISSION_CHECKLIST.md`
- Review all requirements

### 3. Submit to Chrome Web Store
- Complete store listing
- Add privacy declarations
- Submit for review

---

## 💡 Tips

### For Best Results

**Facebook:**
- Works best on public videos
- May not work on private posts
- Try different video posts if one fails

**Instagram:**
- Works on posts and reels
- Mobile browser may work differently
- Some videos may be protected

### Debugging Help

**Console Logs:**
- Look for "Video detected" messages
- Check for error messages
- Content scripts log to page console

**Extension Info:**
- Go to `chrome://extensions/`
- Click "Details" on your extension
- Check errors or warnings

---

## 📞 Need Help?

1. **Check Documentation:**
   - `README_EXTENSION.md` - Full documentation
   - Console logs - Technical debugging

2. **Review Code:**
   - Content scripts for video detection
   - Popup.js for download logic

3. **Test:**
   - Try different videos
   - Check different pages
   - Verify permissions

---

## 🎉 You're Ready!

Your extension is installed and ready to use. Test it out on Facebook and Instagram!

**Next:** Prepare for Chrome Web Store submission using the submission documentation.

---

**Quick Links:**
- [README_EXTENSION.md](README_EXTENSION.md) - Full documentation
- [START_HERE.md](START_HERE.md) - Submission guide
- [create-icons.html](create-icons.html) - Icon generator

**Happy downloading!** 🚀

