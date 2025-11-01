// Instagram Content Script for Video Detection

let videoDetected = false;
let currentVideoUrl = null;
let videoTitle = 'Instagram Video';

// Function to extract video URL from Instagram page
function extractVideoUrl() {
  try {
    // Instagram stores videos in <video> elements
    const videos = document.querySelectorAll('video');
    
    if (videos.length > 0) {
      // Get the currently visible video
      for (const video of videos) {
        if (video.currentSrc && video.currentSrc !== '') {
          // Instagram videos are usually in .mp4 format
          return video.currentSrc;
        }
      }
      
      // If no currentSrc, try the src attribute
      for (const video of videos) {
        if (video.src) {
          return video.src;
        }
      }
    }
    
    // Alternative method: Look for Instagram-specific video containers
    const videoContainers = document.querySelectorAll('article video');
    for (const video of videoContainers) {
      if (video.currentSrc) {
        return video.currentSrc;
      }
    }
    
    // Try to find video in meta tags
    const metaTags = document.querySelectorAll('meta[property="og:video"]');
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

// Function to extract video title/description
function extractVideoTitle() {
  try {
    // Instagram post descriptions
    const titleSelectors = [
      'article h1',
      'article span',
      '[aria-label*="Caption"] span',
      'ul li[role="menuitem"] span'
    ];
    
    for (const selector of titleSelectors) {
      const element = document.querySelector(selector);
      if (element && element.textContent.trim()) {
        const text = element.textContent.trim();
        if (text.length > 0) {
          return text.substring(0, 100);
        }
      }
    }
    
    // Fallback: try to get username from URL
    const match = window.location.pathname.match(/\/(p|reel|tv)\/([^/]+)/);
    if (match) {
      return `Instagram ${match[1].toUpperCase()}`;
    }
    
    return 'Instagram Video';
  } catch (error) {
    console.error('Error extracting title:', error);
    return 'Instagram Video';
  }
}

// Function to detect if we're on a video/reel page
function isVideoPage() {
  // Check for video indicators
  const indicators = [
    document.querySelector('video'),
    document.querySelector('article video'),
    window.location.pathname.includes('/p/'),
    window.location.pathname.includes('/reel/'),
    window.location.pathname.includes('/tv/')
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
        platform: 'instagram'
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

// Monitor page for changes (important for SPAs like Instagram)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    videoDetected = false;
    currentVideoUrl = null;
    
    // Wait for Instagram's loading to complete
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

// Re-check periodically (Instagram is a heavy SPA)
setInterval(processVideo, 3000);

console.log('Instagram video downloader content script loaded');

