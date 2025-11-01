// Facebook Content Script for Video Detection

let videoDetected = false;
let currentVideoUrl = null;
let videoTitle = 'Facebook Video';

// Function to extract video URL from Facebook page
function extractVideoUrl() {
  try {
    // Try to find video element
    const videos = document.querySelectorAll('video');
    
    if (videos.length > 0) {
      // Get the currently playing video or the first video
      let video = null;
      videos.forEach(v => {
        if (v.currentSrc && v.currentSrc !== '') {
          video = v;
        }
      });
      
      if (!video && videos[0]) {
        video = videos[0];
      }
      
      if (video) {
        // Try to get the highest quality video
        const src = video.currentSrc || video.src;
        
        if (src && (src.includes('.mp4') || src.includes('video') || src.includes('fbcdn'))) {
          return src;
        }
      }
    }
    
    // Alternative method: Look for data attributes in Facebook's DOM
    const potentialSources = document.querySelectorAll('[data-testid="playable"] video');
    for (const video of potentialSources) {
      if (video.currentSrc) {
        return video.currentSrc;
      }
    }
    
    // Try to find video in meta tags
    const metaTags = document.querySelectorAll('meta[property*="video"]');
    for (const meta of metaTags) {
      const content = meta.getAttribute('content');
      if (content && content.includes('.mp4')) {
        return content;
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error extracting video URL:', error);
    return null;
  }
}

// Function to extract video title
function extractVideoTitle() {
  try {
    // Try multiple selectors for Facebook titles
    const titleSelectors = [
      '[data-testid="story-subtitle"]',
      '[data-testid="post_message"]',
      'h2[dir="auto"]',
      '._4kuw',
      '._64i2',
      'span[dir="auto"]'
    ];
    
    for (const selector of titleSelectors) {
      const element = document.querySelector(selector);
      if (element && element.textContent.trim()) {
        return element.textContent.trim().substring(0, 100);
      }
    }
    
    return 'Facebook Video';
  } catch (error) {
    console.error('Error extracting title:', error);
    return 'Facebook Video';
  }
}

// Function to detect if we're on a video page
function isVideoPage() {
  // Check for video-related indicators
  const indicators = [
    document.querySelector('video'),
    document.querySelector('[data-testid="playable"]'),
    window.location.pathname.includes('/watch'),
    window.location.pathname.includes('/videos')
  ];
  
  return indicators.some(indicator => indicator !== null);
}

// Main function to process video
function processVideo() {
  if (!isVideoPage()) {
    return;
  }
  
  const videoUrl = extractVideoUrl();
  
  if (videoUrl && videoUrl !== currentVideoUrl) {
    currentVideoUrl = videoUrl;
    videoDetected = true;
    videoTitle = extractVideoTitle();
    
    console.log('Video detected:', videoUrl);
    
    // Notify popup if open
    try {
      chrome.runtime.sendMessage({
        action: 'videoDetected',
        videoUrl: videoUrl,
        title: videoTitle,
        quality: 'Best Available',
        platform: 'facebook'
      });
    } catch (error) {
      console.log('Popup may not be open');
    }
  }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getVideoInfo') {
    processVideo();
    
    if (videoDetected && currentVideoUrl) {
      sendResponse({
        success: true,
        videoUrl: currentVideoUrl,
        title: videoTitle,
        quality: 'Best Available'
      });
    } else {
      sendResponse({
        success: false,
        message: 'No video detected'
      });
    }
    return true; // Keep message channel open for async response
  }
});

// Monitor page for changes (important for SPAs)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    videoDetected = false;
    currentVideoUrl = null;
    
    // Wait for page to settle
    setTimeout(() => {
      processVideo();
    }, 2000);
  }
  
  // Also check periodically for new videos
  processVideo();
}).observe(document, { subtree: true, childList: true });

// Initial check
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(processVideo, 1000);
  });
} else {
  setTimeout(processVideo, 1000);
}

// Re-check periodically
setInterval(processVideo, 3000);

console.log('Facebook video downloader content script loaded');

