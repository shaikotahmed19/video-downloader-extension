# Chrome Web Store Submission Checklist

## 🚀 Quick Reference Checklist

Use this checklist before submitting your extension to ensure a smooth review process.

---

## Phase 1: Preparation

### Account Setup
- [ ] Developer account registered ($5 one-time fee)
- [ ] Two-factor authentication enabled
- [ ] Contact information updated and verified
- [ ] Email notifications enabled in account settings

### Extension Code
- [ ] **Manifest V3** used (not V2)
- [ ] Extension has **ONE clear, single purpose**
- [ ] All functionality works without errors
- [ ] Tested in Chrome Stable and potentially Canary
- [ ] No console errors or warnings
- [ ] Code is production-ready (no debug code)

### Icons (Required)
- [ ] `icon16.png` - 16x16 pixels
- [ ] `icon48.png` - 48x48 pixels
- [ ] `icon128.png` - 128x128 pixels
- [ ] All icons are high-quality PNGs
- [ ] Icons are clear and recognizable
- [ ] Consistent design across all sizes

### Permissions
- [ ] Only necessary permissions requested
- [ ] Each permission can be justified
- [ ] No broad permissions like `<all_urls>` unless absolutely required
- [ ] `activeTab` used instead of full site access when possible

---

## Phase 2: Store Listing Information

### Basic Details
- [ ] **Name**: Clear, descriptive, ≤45 characters
- [ ] **Short description**: ≤132 characters
- [ ] **Detailed description**: Comprehensive, up to 16,000 characters
- [ ] **Category**: Most appropriate category selected
- [ ] **Language**: Primary language set

### Visual Assets
- [ ] **Icons uploaded**: 16, 48, and 128 pixels
- [ ] **Screenshots**: At least 1 (max 5)
  - [ ] Dimensions: 1280x800 or 640x400 pixels
  - [ ] Show actual extension functionality
  - [ ] High quality, clear, professional
  - [ ] No placeholders or mockups
- [ ] **Promotional images** (optional): If added, correct dimensions

### Additional Fields
- [ ] Support site URL (recommended)
- [ ] Privacy policy URL (if collecting data)
- [ ] Clear value proposition
- [ ] No misleading claims
- [ ] Accurate feature descriptions

---

## Phase 3: Privacy Declaration

### Single Purpose
- [ ] ONE clear purpose stated
- [ ] Purpose matches actual functionality
- [ ] No conflicting or unrelated features

### Permission Justification
- [ ] Each permission explained
- [ ] Clear "why" for each permission
- [ ] Specific use cases provided

### Data Collection (If Applicable)
- [ ] **What data is collected**: Clearly listed
- [ ] **Why it's collected**: Purpose explained
- [ ] **How it's used**: Usage described
- [ ] **Where stored**: Location specified
- [ ] **Who has access**: Access controlled
- [ ] **Privacy policy**: Complete and accessible
- [ ] **User consent**: Obtained when required

### If NOT Collecting Data
- [ ] Explicitly state "no data collected"
- [ ] All privacy fields accurately completed

---

## Phase 4: Distribution Settings

### Visibility & Pricing
- [ ] **Pricing**: Free or Paid selected
- [ ] **Countries**: All or specific regions
- [ ] **Visibility**: Public, Unlisted, or Private

### Content Rating
- [ ] Appropriate age rating selected
- [ ] Accurate content warnings

---

## Phase 5: Package Preparation

### ZIP File Creation
- [ ] All necessary files included
- [ ] `manifest.json` at root level
- [ ] No unnecessary files:
  - [ ] No `node_modules/`
  - [ ] No `.git/` or `.gitignore`
  - [ ] No `.DS_Store` or `Thumbs.db`
  - [ ] No source files (.ts, .scss, .coffee)
  - [ ] No test files
  - [ ] No documentation files
  - [ ] No LICENSE or README files
- [ ] File size under 2GB
- [ ] All paths are relative

### Pre-Upload Testing
- [ ] Extract ZIP and verify structure
- [ ] Load extension from extracted files
- [ ] Test all features after extraction
- [ ] No missing files or broken paths
- [ ] Manifest validation passed

---

## Phase 6: Upload & Submission

### Dashboard Upload
- [ ] ZIP file uploaded successfully
- [ ] No upload errors
- [ ] Package recognized by dashboard

### Information Review
- [ ] All required fields completed
- [ ] Store listing information reviewed
- [ ] Privacy information accurate
- [ ] Distribution settings correct
- [ ] No typos or errors

### Final Checks
- [ ] Read all sections twice
- [ ] Compare store listing to actual extension
- [ ] Verify permissions match functionality
- [ ] Confirm privacy policy accessible (if provided)

### Submission
- [ ] Click "Submit for Review"
- [ ] Choose publishing option (immediate or deferred)
- [ ] Confirm submission
- [ ] Note submission date

---

## Phase 7: Post-Submission

### Monitoring
- [ ] Check dashboard regularly
- [ ] Monitor email for notifications
- [ ] Note submission ID for reference

### Response Preparedness
- [ ] Ready to address questions
- [ ] Available to make quick fixes
- [ ] Understanding common rejection reasons

---

## Common Mistakes to Avoid ❌

### Immediate Rejections
- ❌ Using Manifest V2 instead of V3
- ❌ Multiple unrelated purposes
- ❌ Unjustified permissions
- ❌ Missing privacy policy when required
- ❌ Misleading descriptions
- ❌ No icons or low-quality icons
- ❌ ZIP file with wrong structure
- ❌ Extension doesn't work as described

### Slower Review / Revisions Needed
- ⚠️ Poor quality screenshots
- ⚠️ Vague single purpose statement
- ⚠️ Missing permission justifications
- ⚠️ Incomplete privacy declarations
- ⚠️ Typos in descriptions
- ⚠️ Generic or placeholder text

---

## Quick Reference: Manifest V3 Essentials

```json
{
  "manifest_version": 3,
  "name": "Extension Name",
  "version": "1.0.0",
  "description": "Clear description",
  
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  
  "action": {
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    },
    "default_popup": "popup.html",
    "default_title": "Extension Name"
  },
  
  "permissions": [],
  "host_permissions": [],
  
  "background": {
    "service_worker": "background.js",
    "type": "module"
  },
  
  "content_scripts": []
}
```

---

## Review Timeline Expectations

| Status | Expected Duration |
|--------|-------------------|
| Pending Review | 1-3 days typical |
| Under Review | Varies by complexity |
| Needs Changes | Fix and resubmit |
| Approved | Available immediately |
| Rejected | Address and resubmit |

**Note:** Contact support if pending >3 weeks

---

## Emergency Contacts & Resources

- **Developer Dashboard**: https://chrome.google.com/webstore/developer/dashboard
- **Program Policies**: https://developer.chrome.com/docs/webstore/program-policies/
- **Help Center**: https://support.google.com/chrome_webstore
- **Documentation**: https://developer.chrome.com/docs/extensions/

---

## Final Pre-Submit Questions

Before clicking "Submit for Review", ask yourself:

1. ✅ Does my extension do EXACTLY what I described?
2. ✅ Can I justify EVERY permission I requested?
3. ✅ Is my single purpose statement crystal clear?
4. ✅ Have I tested EVERY feature after zipping?
5. ✅ Are my screenshots showing REAL functionality?
6. ✅ Did I double-check for typos and errors?
7. ✅ Is my privacy declaration complete and accurate?
8. ✅ Can users trust my extension with their data?

---

**If you can answer YES to all questions above, you're ready to submit!** 🎯

Good luck with your submission! 🚀

