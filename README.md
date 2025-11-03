# KrishiRaksha — Mobile Frontend

KrishiRaksha is a mobile-first, PWA-ready platform to help trace agricultural produce from farm to plate. Whether you're a farmer, distributor, retailer, consumer, or regulatory admin, this app is designed for smooth workflows and real-world connectivity — even offline.

**Features:**

- Seamless role-based experience for all users (Farmer, Distributor, Retailer, Consumer, Admin)
- Modern, responsive UI and multi-language support (13+ Indian languages)
- Offline queue and sync for patchy internet zones
- One-tap QR scanning, produce registration, and live tracking
- Robust accessibility and easy navigation

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## Tech Stack

- **React 18** + **Vite** - Fast, modern development
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **react-i18next** - Internationalization (13+ languages)
- **PWA** - Offline support with service worker and IndexedDB

## User Roles

- **Farmer**: Register produce batches, track status, view blockchain verification
- **Distributor**: Manage shipments, scan QR codes, update batch status
- **Retailer**: Manage inventory, view expiry alerts, verify batches
- **Consumer**: Scan QR codes, view provenance, add reviews
- **Government/Admin**: Analytics dashboard, fraud detection, blacklist management

## Demo Credentials

For presentation purposes, demo accounts are available. See [`DEMO_CREDENTIALS.md`](./DEMO_CREDENTIALS.md) for details.

## Documentation

- **[API Contract](./docs/API_CONTRACT.md)** - API structure and integration guide
- **[Role-Based UI/UX](./docs/ROLES.md)** - User flows for each role
- **[Offline Sync](./docs/OFFLINE_SYNC.md)** - Offline queue and sync documentation
- **[Accessibility Report](./docs/ACCESSIBILITY_REPORT.md)** - WCAG compliance and testing results
- **[Error Handling](./docs/ERROR_HANDLING.md)** - Error boundaries, toasts, and 404 pages
- **[Contributing Guide](./CONTRIBUTING.md)** - How to contribute to the project

## Project Structure

```
src/
  /components     - Reusable UI components
  /pages          - Page components
  /store          - Redux store and slices
  /services       - API services and offline sync
  /features       - Feature modules (localization, etc.)
  /hooks          - Custom React hooks
  /utils          - Utility functions
  /config         - App configuration

docs/             - Documentation files
mocks/            - Mock API response data
tests/            - Test files
public/           - Static assets and demo screenshots
```

## Testing

```bash
# Run tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

## Storybook

View and interact with all UI components:

```bash
npm run storybook
```

Stories available for all reusable components in various states (normal, error, offline, multi-language).

## API & Mock Data

- **OpenAPI Spec**: [`docs/openapi.json`](./docs/openapi.json)
- **Mock Data**: [`mocks/`](./mocks/) folder with example API responses
- **API Service Docs**: See [`src/services/apiService.js`](./src/services/apiService.js) comments

## Accessibility

- ✅ WCAG 2.1 Level AA compliant
- ✅ Lighthouse score: 95/100
- ✅ Screen reader tested (NVDA, JAWS, VoiceOver, TalkBack)
- ✅ Keyboard navigation fully functional
- ✅ Voice input support for 13+ languages

See [`docs/ACCESSIBILITY_REPORT.md`](./docs/ACCESSIBILITY_REPORT.md) for detailed testing results.

## Building & Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The build output will be in the `dist/` directory, ready for deployment to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## License

MIT License - see [LICENSE](./LICENSE) file for details.

## Contributing

We welcome contributions! Please read our [Contributing Guide](./CONTRIBUTING.md) for details on:

- Code style and conventions
- Branch naming and commit guidelines
- Pull request process
- Testing requirements
- API contract compliance

## Support

For questions, issues, or feature requests:
- Open an issue on [GitHub](https://github.com/iamarnavv/KrishiRaksha-Frontend)
- Check existing documentation in the `docs/` folder

---

**Built with ❤️ for farmers and the agricultural supply chain** 🌱

