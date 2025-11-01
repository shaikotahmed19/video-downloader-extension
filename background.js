// Background Service Worker for Video Downloader Extension

console.log('Video Downloader background service worker loaded');

// Install listener
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Extension installed:', details.reason);
  
  if (details.reason === 'install') {
    // First time installation
    console.log('First time install');
  } else if (details.reason === 'update') {
    // Extension updated
    console.log('Extension updated');
  }
});

// Listen for extension icon click
chrome.action.onClicked.addListener((tab) => {
  console.log('Extension icon clicked on:', tab.url);
  // Popup should handle this, but we can add fallback logic here if needed
});

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Message received:', message.action);
  
  if (message.action === 'videoDetected') {
    // Store video info for popup to access
    chrome.storage.local.set({
      lastVideo: {
        url: message.videoUrl,
        title: message.title,
        quality: message.quality,
        platform: message.platform,
        timestamp: Date.now()
      }
    });
  }
  
  return true; // Keep message channel open
});

// Handle download events
chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
  console.log('Download item:', item);
  // We can customize filename here if needed
});

// Error handling
chrome.downloads.onChanged.addListener((downloadDelta) => {
  if (downloadDelta.error) {
    console.error('Download error:', downloadDelta.error);
  }
});

// Keep service worker alive periodically
setInterval(() => {
  console.log('Service worker alive');
}, 30000); // Every 30 seconds

