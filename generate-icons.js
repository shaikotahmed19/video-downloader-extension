const sharp = require('sharp');

// Function to create SVG icon with download symbol
function createSVGIcon(size) {
  const rx = size * 0.15; // rounded corner radius
  
  let iconContent = '';
  
  if (size >= 48) {
    // Larger icons: detailed download icon with cloud disk and arrow
    iconContent = `
    <!-- Cloud disk -->
    <circle cx="${size * 0.5}" cy="${size * 0.35}" r="${size * 0.25}" fill="white"/>
    <rect x="${size * 0.325}" y="${size * 0.5}" width="${size * 0.35}" height="${size * 0.2}" fill="white"/>
    <!-- Arrow -->
    <polygon points="${size * 0.5},${size * 0.5} ${size * 0.4},${size * 0.65} ${size * 0.6},${size * 0.65}" fill="white"/>
    `;
  } else {
    // Smaller icons: simple arrow
    iconContent = `
    <polygon points="${size * 0.5},${size * 0.4} ${size * 0.4},${size * 0.6} ${size * 0.5},${size * 0.55} ${size * 0.6},${size * 0.6}" fill="white"/>
    `;
  }
  
  const svg = `
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${rx}" fill="url(#grad)"/>
  ${iconContent}
</svg>`.trim();
  
  return Buffer.from(svg);
}

async function generateIcons() {
  console.log('🎨 Generating icons for Social Video Downloader...\n');
  
  const sizes = [16, 48, 128];
  const fs = require('fs');
  const path = require('path');
  
  // Ensure icons directory exists
  const iconsDir = path.join(__dirname, 'icons');
  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
  }
  
  for (const size of sizes) {
    try {
      console.log(`Creating icon${size}.png...`);
      
      const svgBuffer = createSVGIcon(size);
      const outputPath = path.join(iconsDir, `icon${size}.png`);
      
      // Convert SVG to PNG
      await sharp(svgBuffer)
        .png()
        .toFile(outputPath);
      
      console.log(`✅ Created: icons/icon${size}.png`);
    } catch (error) {
      console.error(`❌ Error creating icon${size}.png:`, error.message);
    }
  }
  
  console.log('\n🎉 All icons generated successfully!');
  console.log('📁 Icons saved to: icons/ folder\n');
  
  // Verify files exist
  console.log('Verifying icons...');
  for (const size of sizes) {
    const iconPath = path.join(iconsDir, `icon${size}.png`);
    if (fs.existsSync(iconPath)) {
      const stats = fs.statSync(iconPath);
      console.log(`✓ icon${size}.png exists (${stats.size} bytes)`);
    } else {
      console.log(`✗ icon${size}.png missing!`);
    }
  }
}

// Run the generator
generateIcons().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});

