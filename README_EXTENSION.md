# Social Video Downloader - Chrome Extension

A Chrome extension to download videos from Facebook and Instagram with one click.

## 🎯 Features

- **Facebook Support** - Download videos from Facebook posts
- **Instagram Support** - Download videos from Instagram posts and reels
- **One-Click Download** - Simple, intuitive interface
- **Auto-Detection** - Automatically detects videos on the page
- **Modern UI** - Beautiful gradient interface
- **Lightweight** - Minimal impact on browser performance

## 📦 Installation

### From Source

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top-right corner)
4. Click "Load unpacked"
5. Select the extension folder
6. The extension is now installed!

### Creating Icons

Before loading the extension, you need to create icons:

1. Open `create-icons.html` in your browser
2. Click "Download All Icons"
3. Save the downloaded PNG files to the `icons/` folder with names:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

**Or** create custom icons following the guidelines in `icons/README.md`

## 🚀 Usage

### Using the Extension

1. Navigate to a Facebook or Instagram video page
2. Click the extension icon in your browser toolbar
3. The popup will show detected video information
4. Click "Download Video" to save the video
5. The video will be saved to your default Downloads folder

### Supported URLs

**Facebook:**
- `https://www.facebook.com/watch/?v=...`
- `https://www.facebook.com/.../videos/...`
- Mobile versions

**Instagram:**
- `https://www.instagram.com/p/...` (Posts)
- `https://www.instagram.com/reel/...` (Reels)
- `https://www.instagram.com/tv/...` (TV)

## 📁 Project Structure

```
video-downloader-extension/
├── manifest.json                 # Extension configuration
├── popup.html                    # Extension popup UI
├── popup.css                     # Popup styles
├── popup.js                      # Popup logic
├── background.js                 # Service worker
├── content-facebook.js           # Facebook content script
├── content-instagram.js          # Instagram content script
├── create-icons.html             # Icon generator tool
├── icons/                        # Extension icons
│   ├── icon16.png                # 16x16 icon
│   ├── icon48.png                # 48x48 icon
│   ├── icon128.png               # 128x128 icon
│   └── README.md                 # Icon guidelines
├── README_EXTENSION.md           # This file
└── [Submission docs]             # Chrome Web Store docs
```

## 🛠️ Development

### Prerequisites

- Google Chrome browser
- Basic knowledge of HTML, CSS, JavaScript
- Text editor (VS Code recommended)

### Making Changes

1. Edit the relevant files
2. Go to `chrome://extensions/`
3. Click the refresh icon on your extension
4. Test your changes

### Debugging

**Popup Debugging:**
- Right-click extension icon → "Inspect popup"

**Content Script Debugging:**
- Go to Facebook/Instagram page
- Press F12 to open DevTools
- Console will show extension logs

**Background Script Debugging:**
- Go to `chrome://extensions/`
- Find your extension
- Click "service worker" link

## 🔧 Technical Details

### Manifest V3

This extension uses Manifest V3, the latest Chrome extension platform:
- Service worker (background.js) instead of background pages
- Action instead of browser_action
- No persistent background processing

### Permissions

- `storage` - Store extension preferences
- `activeTab` - Access current tab
- `downloads` - Download videos
- `tabs` - Get tab information
- `host_permissions` - Access Facebook and Instagram

### How It Works

1. **Content Scripts** detect videos on Facebook/Instagram pages
2. Video URL is extracted from the page DOM
3. **Popup** queries the content script for video info
4. User clicks download button
5. Video is downloaded using Chrome's downloads API

## 📋 Submission to Chrome Web Store

This extension is ready for Chrome Web Store submission. See the submission documentation:

- **[START_HERE.md](START_HERE.md)** - Start here for submission guide
- **[INDEX.md](INDEX.md)** - Complete documentation index
- **[SUBMISSION_CHECKLIST.md](SUBMISSION_CHECKLIST.md)** - Submit checklist

### Single Purpose

**"Downloads videos from Facebook and Instagram when users click the download button"**

### Permission Justifications

**Storage Permission:**
"Store user preferences (download location, quality settings) locally on the device."

**ActiveTab Permission:**
"Access current tab to detect and extract video URLs when user opens the extension."

**Downloads Permission:**
"Download videos to user's Downloads folder when they click the download button."

**Host Permissions (Facebook/Instagram):**
"Access video data on Facebook and Instagram pages to extract video URLs. Only used when user opens extension on a video page."

### Privacy Declaration

**Data Collection:** None. All processing happens locally in the browser. No data is collected, stored, or transmitted.

## ⚠️ Important Notes

### Legal Considerations

- Respect copyright when downloading videos
- Only download videos you have permission to save
- Use responsibly and ethically
- This tool is for personal use only

### Technical Limitations

- Depends on Facebook/Instagram page structure (may break with site updates)
- Some videos may be DRM-protected and not downloadable
- Quality depends on what's available on the page
- Videos with authentication may not work

## 🐛 Troubleshooting

### "No video detected"

**Solutions:**
- Make sure you're on a video post/page
- Refresh the page
- Click "Refresh" button in the popup
- Check browser console for errors

### "Download failed"

**Solutions:**
- Check internet connection
- Try downloading again
- Video may be protected or unavailable
- Check Chrome download permissions

### Extension not working

**Solutions:**
- Reload the extension in `chrome://extensions/`
- Clear browser cache
- Check console for errors
- Ensure Manifest V3 is supported in your Chrome version

## 🚧 Known Issues

- Instagram Reels detection may be inconsistent
- Facebook videos with special protection may not download
- Some video formats may not be supported
- Works best on desktop (mobile Facebook/Instagram may differ)

## 📝 License

This project is provided as-is for educational purposes. Use responsibly and respect copyright laws.

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📞 Support

For issues:
1. Check the Troubleshooting section
2. Review console logs
3. Check Chrome Web Store submission docs

## 🎉 Credits

Built with:
- Manifest V3
- Chrome Extensions API
- Modern CSS gradients
- Vanilla JavaScript

---

**Note:** Before submitting to Chrome Web Store, ensure:
- ✅ Icons are created and placed in `icons/` folder
- ✅ All features are tested
- ✅ Follow submission checklist
- ✅ Read Chrome Web Store policies

**Ready to submit?** Start with [START_HERE.md](START_HERE.md) 🚀

