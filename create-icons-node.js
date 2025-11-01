// Node.js script to create PNG icons for Chrome extension
const fs = require('fs');
const path = require('path');

// Create canvas and 2D context simulation
function createIconPng(size) {
  // For simplicity, we'll create a base64-encoded PNG
  // This is a purple gradient icon with download symbol
  
  // Simple PNG signature and minimal PNG structure
  // In a real scenario, you'd use a library like 'canvas' or 'sharp'
  
  // For now, let's create a simple SVG and note that user needs proper tools
  const svg = `
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.15}" fill="url(#grad)"/>
  ${size >= 48 ? `
  <!-- Cloud disk -->
  <circle cx="${size * 0.5}" cy="${size * 0.35}" r="${size * 0.25}" fill="white"/>
  <rect x="${size * 0.325}" y="${size * 0.5}" width="${size * 0.35}" height="${size * 0.2}" fill="white"/>
  <!-- Arrow -->
  <polygon points="${size * 0.5},${size * 0.5} ${size * 0.4},${size * 0.65} ${size * 0.6},${size * 0.65}" fill="white"/>
  ` : `
  <!-- Simple arrow for small sizes -->
  <polygon points="${size * 0.5},${size * 0.4} ${size * 0.4},${size * 0.6} ${size * 0.5},${size * 0.55} ${size * 0.6},${size * 0.6}" fill="white"/>
  `}
</svg>
  `.trim();
  
  return svg;
}

console.log('Creating icons...');

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate SVG icons (Chrome Web Store prefers PNG, but SVG works for testing)
const sizes = [16, 48, 128];

sizes.forEach(size => {
  const svg = createIconPng(size);
  const filename = `icon${size}.svg`;
  const filepath = path.join(iconsDir, filename);
  
  fs.writeFileSync(filepath, svg, 'utf8');
  console.log(`✓ Created ${filename}`);
});

console.log('\nNote: These are SVG files for testing.');
console.log('For Chrome Web Store submission, convert to PNG using:');
console.log('1. Open create-icons.html in browser');
console.log('2. Or use ImageMagick: convert icon16.svg icon16.png');
console.log('3. Or use online converter');

