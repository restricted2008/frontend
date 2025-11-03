# Role-Based UI/UX Documentation

This document describes how the KrishiRaksha UI changes based on user roles, including navigation flows, available features, and user experience for each role.

## Overview

KrishiRaksha supports five distinct user roles, each with tailored interfaces and functionality:

1. **Farmer** - Register and track produce
2. **Distributor** - Manage distribution channels
3. **Retailer** - Manage inventory and sales
4. **Consumer** - Scan and verify produce
5. **Government/Admin** - Monitor and analyze data

---

## 1. Farmer Role

### Dashboard Features
- **Weather Information**: Current weather conditions for farming decisions
- **Today's Summary**: Quick stats (batch count, pending verifications)
- **My Batches**: List of all registered produce batches
- **Register Produce Button**: Quick access to batch registration

### Navigation
- Bottom Tab Bar: Dashboard | Profile
- Floating Action Button: Quick access to produce registration

### Key Flows

#### Register Produce
1. Tap "Register Produce" button or FAB
2. Fill in produce details (name, quantity, location, harvest date)
3. Upload images (optional)
4. Review QR code preview
5. Submit and receive batch ID

#### View Batch Details
1. Tap on any batch from the list
2. See full details: quantity, location, harvest date, status
3. View blockchain verification hash
4. Add review (if applicable)

### UI Screenshots
- Dashboard with batch list
- Produce registration form
- Batch details with blockchain info

---

## 2. Distributor Role

### Dashboard Features
- **Batch Timeline**: Visual timeline of incoming/outgoing batches
- **Status Indicators**: In-transit, received status
- **Scan QR**: Quick scan button for each batch

### Navigation
- Bottom Tab Bar: Dashboard | Profile

### Key Flows

#### Manage Batch Timeline
1. View timeline of all batches in distribution
2. See origin (Farmer) and destination (Retailer)
3. Update status by scanning QR codes
4. Track batch progression through supply chain

#### Scan and Update Status
1. Tap "Scan" on any batch
2. Scan QR code with camera
3. Update batch status automatically
4. View updated timeline

### UI Screenshots
- Timeline view with batch flow
- QR scan interface
- Status update confirmation

---

## 3. Retailer Role

### Dashboard Features
- **Inventory Grid**: 2-column grid of inventory items
- **Expiry Alerts**: Visual indicators for items expiring soon
- **Quantity & Expiry**: Key information at a glance

### Navigation
- Bottom Tab Bar: Dashboard | Profile

### Key Flows

#### View Inventory
1. See all inventory items in grid layout
2. Items with expiry alerts highlighted in red
3. Tap any item to view full batch details

#### Manage Expiry Alerts
1. Items expiring within 3 days show alert badge
2. Red border highlights urgent items
3. Quick access to batch details for management

### UI Screenshots
- Inventory grid with alerts
- Batch detail view from inventory

---

## 4. Consumer Role

### Dashboard Features
- **Scan QR Code Card**: Large, prominent scan button
- **Recent Scans**: History of scanned batches
- **Verify Produce**: View provenance information

### Navigation
- Bottom Tab Bar: Home | Profile

### Key Flows

#### Scan QR Code
1. Tap "Scan QR Code" card
2. Camera opens to scan batch QR code
3. View batch information: produce name, origin, harvest date
4. Option to add review

#### View Batch Information
1. After scanning, see full batch details
2. View blockchain verification
3. See farmer information
4. Add rating and review

#### Add Review
1. From batch details, tap "Add Review"
2. Select rating (1-5 stars)
3. Choose emoji reaction
4. Write comment
5. Submit review

### UI Screenshots
- Home screen with scan card
- QR scan interface
- Batch verification view
- Review submission form

---

## 5. Government/Admin Role

### Dashboard Features
- **Analytics Grid**: Key metrics in 2x2 grid
  - Total Producers
  - Total Batches
  - Fraud Alerts (highlighted if > 0)
  - Verified Percentage
- **Fraud Alerts List**: Detailed alert information
- **Blacklist Actions**: Quick actions for suspicious producers

### Navigation
- Bottom Tab Bar: Analytics | Profile

### Key Flows

#### View Analytics
1. Dashboard shows key metrics at a glance
2. Fraud alerts highlighted with warning icon
3. Tap any metric card for detailed view (future)

#### Handle Fraud Alerts
1. View list of fraud alerts
2. Each alert shows:
   - Producer ID and name
   - Reason for alert
   - Severity level
   - Related batch IDs
3. Tap "Blacklist" to take action
4. Confirm blacklist action

### UI Screenshots
- Analytics dashboard
- Fraud alerts list
- Blacklist confirmation

---

## Common Features (All Roles)

### Profile Page
- User information card (avatar, name, role)
- Language selector (expandable dropdown)
- Settings link
- Help & Support link
- Logout button

### Settings Page
- Language preferences
- Notification settings
- Offline mode toggle
- Auto-sync toggle
- Account management links
- Privacy Policy and Terms links

### Navigation Patterns

#### Bottom Tab Bar
- **Farmer/Distributor/Retailer**: Dashboard | Profile
- **Consumer**: Home | Profile
- **Government**: Analytics | Profile

#### Floating Action Button
- **Farmer**: Register Produce
- **Distributor**: Scan QR (if applicable)
- **Retailer**: Add Inventory (future)
- **Consumer**: Scan QR
- **Government**: Not shown

### Role-Based Routing

All routes are protected by:
1. Authentication check
2. Role-based authorization
3. Automatic redirect to appropriate dashboard if role mismatch

Example routes:
- `/farmer-dashboard` - Only accessible by farmers
- `/consumer-home` - Only accessible by consumers
- `/government-analytics` - Only accessible by government/admin

---

## Visual Design Principles

### Color Scheme
- Background: Cream (#FFF9E5)
- Primary Text: Deep Green (#207040)
- Borders/Accents: Solid Green (#2DC653)

### Typography
- Headings: Poppins Bold (700)
- Body: Poppins Regular (400)
- Large, clear text for mobile readability

### Layout
- Single-column flow optimized for mobile (375-430px wide)
- Generous white space
- Lightly elevated cards with green borders
- Large tap targets (minimum 48x48px)

### Accessibility
- High contrast text
- Large touch areas
- Voice input support
- Screen reader friendly
- ARIA labels on all interactive elements

---

## User Stories

### Farmer Story
"As a farmer, I want to register my produce batches so that consumers can verify the origin and quality of my produce."

### Distributor Story
"As a distributor, I want to track batches through the supply chain so that I can manage logistics efficiently."

### Retailer Story
"As a retailer, I want to monitor inventory expiry dates so that I can reduce waste and ensure freshness."

### Consumer Story
"As a consumer, I want to scan QR codes to verify produce origin so that I can make informed purchasing decisions."

### Government Story
"As a government official, I want to monitor fraud alerts so that I can ensure food safety and traceability compliance."

---

## Future Enhancements

- Push notifications for each role
- Advanced analytics charts for government
- Bulk operations for retailers
- QR code generation preview for farmers
- Multi-language support expansion
- Dark mode support

