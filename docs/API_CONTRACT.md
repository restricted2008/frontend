# Data Contract & Schema Sync Documentation

This document describes the API contract, data schemas, and synchronization process between frontend and backend to prevent mismatches.

## API Contract Overview

The complete API contract is defined in `/docs/openapi.json` (OpenAPI 3.0.3 specification).

### Contract Location
- **OpenAPI Spec**: `/docs/openapi.json`
- **Mock Data**: `/mocks/*.json`
- **Service Documentation**: `/src/services/apiService.js`

---

## Entity Schemas

### User Entity

```typescript
interface User {
  id: string;              // UUID format
  name: string;
  email: string;           // Valid email format
  phone?: string;          // Optional, format: +91XXXXXXXXXX
  role: 'farmer' | 'distributor' | 'retailer' | 'consumer' | 'government' | 'admin';
  avatar?: string;        // Emoji or URL
  createdAt: string;       // ISO 8601 datetime
  updatedAt: string;       // ISO 8601 datetime
}
```

**Frontend Redux**: `authSlice.user` and `userSlice.profile`

### Batch Entity

```typescript
interface Batch {
  id: string;              // Format: "batch-{number}" or UUID
  produceName: string;
  quantity: number;
  unit: 'kg' | 'tons';
  location: string;
  harvestDate: string;     // ISO date format (YYYY-MM-DD)
  status: 'pending' | 'verified' | 'in-transit' | 'received' | 'expired';
  verified: boolean;
  qrCode: string;          // Format: "KR-BATCH-{id}-{hash}"
  blockchainHash?: string;  // Format: "0x{hex}" or null
  images: string[];        // Array of image URLs
  farmerId: string;        // UUID of farmer user
  createdAt: string;       // ISO 8601 datetime
  updatedAt: string;       // ISO 8601 datetime
}
```

**Frontend Redux**: `produceSlice.batches` and `produceSlice.selectedBatch`

### Review Entity

```typescript
interface Review {
  id: string;              // UUID format
  batchId: string;
  userId: string;          // UUID format
  userName: string;
  rating: number;          // Integer, 1-5
  comment?: string;
  emoji?: string;          // Optional emoji reaction
  createdAt: string;       // ISO 8601 datetime
}
```

**Frontend**: Currently not stored in Redux, fetched on-demand

### Notification Entity

```typescript
interface Notification {
  id: string;              // UUID format
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  timestamp: string;       // ISO 8601 datetime
  actionUrl?: string;      // Route path for navigation
}
```

**Frontend**: Can be added to Redux `notificationSlice` (future)

### Analytics Entity (Government)

```typescript
interface Analytics {
  totalProducers: number;
  totalBatches: number;
  fraudAlerts: number;
  verifiedPercentage: number;
  recentActivity?: Array<{
    date: string;          // ISO date
    batchesCreated: number;
    batchesVerified: number;
    scans: number;
  }>;
  topProducers?: Array<{
    id: string;
    name: string;
    batches: number;
    rating: number;
  }>;
}
```

**Frontend**: Fetched on-demand for government dashboard

### Fraud Alert Entity

```typescript
interface FraudAlert {
  id: string;              // UUID format
  producerId: string;
  producerName: string;
  reason: string;
  severity: 'low' | 'medium' | 'high';
  createdAt: string;       // ISO 8601 datetime
  batchIds?: string[];     // Related batch IDs
  status?: 'pending' | 'investigating' | 'resolved';
}
```

**Frontend**: Fetched on-demand for government dashboard

---

## Contract Change Process

### When Backend Changes API

1. **Backend team** updates API specification
2. **Frontend team** receives notification (email/Slack/issue)
3. **Frontend team** updates:
   - `/docs/openapi.json` - Update schema definitions
   - `/mocks/*.json` - Update example responses
   - `/src/services/apiService.js` - Update TypeScript/JSDoc comments
   - Redux slices if entity shapes change
4. **Testing**: Verify all affected components work with new contract
5. **Deployment**: Coordinate frontend and backend deployments

### When Frontend Needs Changes

1. **Frontend team** proposes API changes via GitHub issue
2. **Backend team** reviews and approves/rejects
3. **If approved**: Backend implements, then frontend updates contract docs
4. **If rejected**: Frontend adjusts requirements or finds workaround

### Breaking Changes Policy

**Breaking changes** require:
- 2 weeks notice before deployment
- Version bump (API versioning)
- Migration guide
- Deprecation warnings (if possible)

**Non-breaking changes** (additive):
- New optional fields
- New endpoints
- Additional response properties
- Can be deployed without coordination

---

## Mock Data Structure

Mock data files in `/mocks/` match the exact response format expected from the API.

### File Organization

```
mocks/
  ├── batches.json        # GET /produce/batches response
  ├── user.json           # GET /user/profile response
  ├── notifications.json  # GET /user/notifications response
  ├── reviews.json        # GET /produce/batches/{id}/reviews response
  ├── analytics.json      # GET /government/analytics response
  └── fraudAlerts.json    # GET /government/fraud-alerts response
```

### Example: batches.json

```json
[
  {
    "id": "batch-001",
    "produceName": "Organic Tomatoes",
    "quantity": 100,
    "unit": "kg",
    "location": "Farm A, Maharashtra",
    "harvestDate": "2024-01-15",
    "status": "verified",
    "verified": true,
    "qrCode": "KR-BATCH-001-XYZ",
    "blockchainHash": "0x1234...",
    "images": ["https://..."],
    "farmerId": "550e8400-...",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

**Usage**: Used in development, Storybook, and tests.

---

## Response Format Standards

### Success Response

```json
{
  "id": "batch-001",
  "produceName": "Tomatoes",
  ...
}
```

### Error Response

```json
{
  "message": "Error description",
  "code": "ERROR_CODE",
  "details": {
    "field": "specific error details"
  }
}
```

### List Response

```json
[
  { "id": "item-1", ... },
  { "id": "item-2", ... }
]
```

### Paginated Response (Future)

```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

---

## Redux State Mapping

### Auth State → User Entity

```javascript
// Redux: authSlice
{
  user: User,              // Maps directly to API User entity
  token: string,
  role: string,
  isAuthenticated: boolean
}
```

### Produce State → Batch Entity

```javascript
// Redux: produceSlice
{
  batches: Batch[],        // Array of Batch entities
  selectedBatch: Batch | null,
  filters: { ... }
}
```

### Offline State → Pending Actions

```javascript
// Redux: offlineSlice
{
  pendingActions: Array<{
    type: string,          // HTTP method
    endpoint: string,      // API endpoint
    payload: any,          // Request body
    tempId?: string,       // Temporary ID for mapping
    timestamp: string
  }>
}
```

---

## Validation Rules

### Frontend Validation

All forms validate before API submission:

```javascript
// Email validation
email: {
  required: true,
  pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  maxLength: 255
}

// Password validation
password: {
  required: true,
  minLength: 6,
  maxLength: 128
}

// Quantity validation
quantity: {
  required: true,
  type: 'number',
  min: 0.01,
  max: 1000000
}
```

### Backend Validation

Backend enforces the same rules and returns errors in consistent format.

---

## Type Safety

### Current Implementation

- **JSDoc comments** in `apiService.js` provide type information
- **Mock data** validates against OpenAPI schema (manual review)
- **PropTypes** or TypeScript can be added for stricter typing

### Future: TypeScript

```typescript
// types/api.ts
export interface Batch {
  id: string;
  produceName: string;
  quantity: number;
  // ... rest of interface
}

// Usage in service
async function getBatch(id: string): Promise<Batch> {
  // ...
}
```

---

## Contract Testing

### Manual Testing

1. Compare API responses with mock data
2. Verify Redux state matches entity shapes
3. Check all fields are handled in UI

### Automated Testing (Future)

```javascript
// Contract test example
test('API response matches Batch schema', async () => {
  const batch = await apiService.getBatch('batch-001')
  expect(batch).toMatchSchema(BatchSchema) // Using JSON Schema validator
})
```

---

## Versioning

### API Versioning

- **Current Version**: v1
- **URL Format**: `https://api.krishiraksha.com/v1/...`
- **Version Header**: `API-Version: 1.0` (optional)

### Frontend Versioning

- **Package Version**: `1.0.0` (semver)
- **Compatible API**: v1.0+
- **Breaking Changes**: Require major version bump

---

## Documentation Sync Checklist

When API changes:

- [ ] Update `/docs/openapi.json`
- [ ] Update `/mocks/*.json` files
- [ ] Update JSDoc in `/src/services/apiService.js`
- [ ] Update Redux slices if needed
- [ ] Update component prop types
- [ ] Update Storybook stories
- [ ] Update tests
- [ ] Update README if API endpoints change
- [ ] Notify team via Slack/email
- [ ] Create migration guide if breaking

---

## Communication Protocol

### Channels

1. **GitHub Issues**: For API change requests
2. **Slack**: For quick coordination
3. **Email**: For breaking changes notification
4. **API Changelog**: `/docs/CHANGELOG.md` (future)

### Response Time

- **Critical Issues**: Within 24 hours
- **Breaking Changes**: 2 weeks notice
- **Non-Breaking Changes**: Next sprint

---

## Best Practices

1. **Never change entity keys** without backend agreement
2. **Always update mocks** when API changes
3. **Document breaking changes** in CHANGELOG
4. **Test contract changes** before deployment
5. **Communicate early** about proposed changes
6. **Maintain backward compatibility** when possible

---

## Future Enhancements

- [ ] Automated contract testing (JSON Schema validation)
- [ ] API versioning strategy
- [ ] Contract-first development workflow
- [ ] TypeScript migration for full type safety
- [ ] API mocking service for development
- [ ] Contract diff tool for review

