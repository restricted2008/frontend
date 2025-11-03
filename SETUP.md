# Quick Setup Guide

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Environment Variables**
   Create a `.env` file in the root directory:
   ```
   VITE_API_BASE_URL=http://localhost:3000/api/v1
   ```
   
   For production, use:
   ```
   VITE_API_BASE_URL=https://api.krishiraksha.com
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

4. **Build for Production**
   ```bash
   npm run build
   ```

## Project Structure Overview

- `src/pages/` - All page components (dashboards, auth, etc.)
- `src/components/` - Reusable UI components
- `src/store/` - Redux store and slices
- `src/services/` - API and offline sync services
- `src/features/` - Feature modules (auth, localization, etc.)
- `src/config/` - App configuration (i18n, etc.)

## Key Features Implemented

✅ Mobile-only responsive design
✅ PWA with offline support
✅ 5 user roles with distinct dashboards
✅ 13+ language support
✅ QR code scanning
✅ Produce registration and tracking
✅ Blockchain verification UI
✅ Review and rating system
✅ Offline sync queue
✅ Voice input support
✅ Accessibility features

## Testing the App

1. Start with `/splash` route
2. Navigate to `/onboarding` to select role
3. Sign up or login
4. Explore role-specific dashboards
5. Test QR scanning, produce registration, etc.

## Notes

- The service worker is registered automatically on app load
- Offline actions are queued and synced when connection is restored
- All forms support voice input (if enabled)
- Pull-to-refresh is available on list pages

