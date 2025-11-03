# Demo Screenshots

This folder contains screenshots and visual documentation for the KrishiRaksha frontend.

## Quick Start: Generating Screenshots

### Using Browser DevTools
1. Run the development server: `npm run dev`
2. Open Chrome/Firefox DevTools (F12)
3. Toggle device toolbar (Ctrl+Shift+M / Cmd+Shift+M)
4. Set device to "iPhone 12 Pro" or "Pixel 5" (375x812 or 390x844)
5. Navigate to the page you want to screenshot
6. Use browser's screenshot tool or extension
7. Save as PNG with descriptive name

### Using Storybook
1. Run Storybook: `npm run storybook`
2. Navigate to component stories
3. Use Storybook's built-in screenshot tools
4. Save screenshots with component state names

## Required Screenshots Checklist

### ✅ Core Pages (High Priority)
- [ ] `01-home.png` - Landing page with login/register buttons
- [ ] `02-login.png` - Login screen with demo credentials card
- [ ] `03-signup.png` - Registration form
- [ ] `04-farmer-dashboard.png` - Farmer dashboard with batches
- [ ] `05-distributor-dashboard.png` - Distributor dashboard
- [ ] `06-retailer-dashboard.png` - Retailer dashboard
- [ ] `07-consumer-home.png` - Consumer home with QR scanner
- [ ] `08-government-analytics.png` - Government analytics dashboard

### ✅ Key User Flows (High Priority)
- [ ] `09-produce-registration.png` - Form for registering new batch
- [ ] `10-batch-details.png` - Detailed view of a produce batch
- [ ] `11-qr-scan.png` - QR code scanning interface
- [ ] `12-review-form.png` - Product review submission
- [ ] `13-profile.png` - User profile page with language selector

### ✅ UI States (Medium Priority)
- [ ] `14-offline-banner.png` - Offline banner at top of screen
- [ ] `15-sync-progress.png` - Sync banner with progress bar
- [ ] `16-error-boundary.png` - Error boundary fallback UI
- [ ] `17-404-page.png` - Custom 404 error page
- [ ] `18-toast-success.png` - Success toast notification
- [ ] `19-toast-error.png` - Error toast notification
- [ ] `20-loading-screen.png` - Loading screen during initialization

### ✅ Accessibility & Features (Medium Priority)
- [ ] `21-language-selector.png` - Language dropdown menu
- [ ] `22-role-switcher.png` - Role switcher dropdown
- [ ] `23-bottom-tab-bar.png` - Bottom navigation bar
- [ ] `24-floating-action-button.png` - FAB for primary actions

### ✅ Multi-Language (Low Priority)
- [ ] `25-hindi-interface.png` - Interface in Hindi
- [ ] `26-tamil-interface.png` - Interface in Tamil
- [ ] `27-telugu-interface.png` - Interface in Telugu

## Screenshot Specifications

### Technical Requirements
- **Format**: PNG (preferred) or JPEG
- **Dimensions**: 
  - Standard: 375x812px (iPhone 12/13/14)
  - Alternative: 390x844px (iPhone 12 Pro/13 Pro)
  - Alternative: 360x800px (Android standard)
- **Device Frame**: Optional but recommended (use browser DevTools or Figma frames)
- **Background**: Transparent or cream (#FFF9E5) background
- **Language**: English (default) unless showing multi-language feature
- **Content**: Show typical/realistic content, not empty states

### Quality Guidelines
- **Resolution**: 2x or 3x for retina displays (750x1624px or 1125x2436px)
- **File Size**: Under 500KB per screenshot
- **Consistency**: Use same device frame and zoom level across all screenshots
- **Annotations**: Optional - can add arrows or labels for key features
- **Privacy**: Blur or replace any sensitive information (real names, phone numbers)

## Organization

### Folder Structure (Optional)
```
public/demo/
  ├── README.md (this file)
  ├── pages/
  │   ├── home.png
  │   ├── login.png
  │   └── ...
  ├── flows/
  │   ├── produce-registration.png
  │   └── ...
  ├── states/
  │   ├── offline-banner.png
  │   └── ...
  └── accessibility/
      └── ...
```

## Usage

These screenshots are used in:
- **README.md** - Main project documentation
- **docs/ROLES.md** - Role-based UI documentation
- **GitHub Repository** - Repository preview and README
- **Presentation Materials** - Hackathon pitches and demos
- **Storybook Documentation** - Component showcase
- **API Documentation** - Visual examples of UI states
- **Contributing Guide** - Examples for new contributors

## Tips for Great Screenshots

1. **Show Realistic Data**: Use meaningful sample data that tells a story
2. **Capture Key Moments**: Screenshot during active interactions (forms filled, buttons hovered)
3. **Highlight Features**: Use annotations or callouts for key features
4. **Consistent Styling**: Maintain same visual style across all screenshots
5. **Test Different States**: Show error states, loading states, empty states
6. **Multi-Language**: Include at least one screenshot showing non-English interface
7. **Accessibility**: Show keyboard navigation, screen reader announcements
8. **Responsive**: If possible, show different screen sizes

## Automation (Future)

Consider automating screenshot generation:
- **Playwright/Selenium**: Automated browser screenshots
- **Storybook Screenshots**: Component-level screenshots
- **Visual Regression Testing**: Capture screenshots during tests

## Contributing

When adding new features:
1. Create screenshots for new pages/components
2. Update this README with new screenshot requirements
3. Add screenshots to relevant documentation
4. Ensure screenshots follow naming conventions

