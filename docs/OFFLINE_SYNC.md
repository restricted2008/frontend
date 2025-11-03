# Offline Queue Edge Case Handling

This document describes how the KrishiRaksha frontend handles offline scenarios, queued actions, temporary IDs, sync failures, and multi-status scenarios.

## Overview

KrishiRaksha is a PWA that must function reliably even when offline. All user actions are queued when offline and automatically synced when connectivity is restored.

## Architecture

### Components

1. **Offline Detection**: Browser `navigator.onLine` API + network event listeners
2. **Action Queue**: Redux slice storing pending actions in IndexedDB
3. **Sync Service**: Background service that processes queued actions when online
4. **Temp ID Mapping**: Tracks temporary frontend IDs and maps them to server IDs after sync

## Flow Diagrams

### Offline Action Queue Flow

```
User Action (Offline)
    ↓
Check Online Status
    ↓ (Offline)
Add to Pending Actions Queue
    ↓
Save to IndexedDB
    ↓
Show UI Feedback ("Queued for sync")
    ↓
Wait for Connection
    ↓ (Online)
Auto-Sync Triggered
    ↓
Process Queue (Sequential)
    ↓
Map Temp IDs to Server IDs
    ↓
Update Redux State
    ↓
Remove from Queue
    ↓
Show Success Toast
```

### Partial Sync Failure Flow

```
Sync in Progress
    ↓
Process Action 1 → ✅ Success
    ↓
Process Action 2 → ❌ Network Error
    ↓
Process Action 3 → ✅ Success
    ↓
Process Action 4 → ❌ Validation Error
    ↓
Result:
- Actions 1 & 3: Removed from queue
- Actions 2 & 4: Kept in queue with error status
    ↓
Show Sync Banner:
"Synced 2/4 actions. 2 failed - tap to retry"
    ↓
User can retry failed actions
```

## Temporary ID Management

### Problem
When creating batches offline, we assign temporary IDs (e.g., `temp-batch-1234567890`). When synced, the server returns the real ID (e.g., `batch-001`). We must update all references.

### Solution

#### 1. Temporary ID Format
```javascript
const tempId = `temp-${entityType}-${Date.now()}`
// Example: "temp-batch-1695123456789"
```

#### 2. ID Mapping Table
```javascript
// Stored in IndexedDB: "idMapping"
{
  tempId: "temp-batch-1695123456789",
  serverId: "batch-001",
  entityType: "batch",
  mappedAt: "2024-01-15T10:30:00Z"
}
```

#### 3. Sync Process
```javascript
// 1. Create batch offline with temp ID
const tempBatch = {
  id: "temp-batch-1695123456789",
  produceName: "Tomatoes",
  ...
}

// 2. Queue action
queueAction({
  type: "POST",
  endpoint: "/produce/batches",
  payload: batchData,
  tempId: tempBatch.id
})

// 3. When syncing online
const response = await api.createBatch(batchData)
// Response: { id: "batch-001", ... }

// 4. Map IDs
await mapTempIdToServerId(
  "temp-batch-1695123456789",
  "batch-001",
  "batch"
)

// 5. Update Redux state
dispatch(updateBatch({
  oldId: "temp-batch-1695123456789",
  newId: "batch-001",
  ...response
}))
```

#### 4. Lookup Function
```javascript
// When displaying batches, check for temp IDs and map them
const getDisplayId = async (id) => {
  if (id.startsWith('temp-')) {
    const mapping = await getIdMapping(id)
    return mapping?.serverId || id
  }
  return id
}
```

## Sync Status Handling

### Action States

```javascript
const actionStates = {
  PENDING: 'pending',      // Queued, not yet attempted
  SYNCING: 'syncing',      // Currently being synced
  SUCCESS: 'success',      // Successfully synced
  FAILED: 'failed',        // Sync failed, needs retry
  PERMANENTLY_FAILED: 'permanent' // Failed after max retries
}
```

### UI States

#### 1. Offline Banner
- **Location**: Top of screen
- **Message**: "You're offline. Some features may be limited."
- **Action**: Retry button (only works when online)

#### 2. Sync Banner
- **Location**: Bottom of screen (above tab bar)
- **Visible**: When `pendingActions.length > 0`
- **Progress Bar**: Visual indicator of sync progress
- **Message**: "Syncing data... (X pending)"

#### 3. Failed Sync Toast
- **Trigger**: When sync action fails
- **Message**: "Failed to sync: [action description]"
- **Actions**: "Retry" | "Dismiss"

### Sync Banner States

```javascript
// No pending actions
if (pendingActions.length === 0) {
  return null // Don't show banner
}

// All syncing
if (pendingActions.every(a => a.status === 'syncing')) {
  return <SyncingBanner progress={calculateProgress()} />
}

// Some failed
if (pendingActions.some(a => a.status === 'failed')) {
  const failedCount = pendingActions.filter(a => a.status === 'failed').length
  return <FailedSyncBanner failedCount={failedCount} onRetry={handleRetry} />
}

// Partial success
const successCount = pendingActions.filter(a => a.status === 'success').length
const totalCount = pendingActions.length
return <PartialSyncBanner success={successCount} total={totalCount} />
```

## Error Handling Scenarios

### 1. Network Error During Sync

```javascript
try {
  await api.createBatch(batchData)
  // Success - remove from queue
  removePendingAction(actionId)
} catch (error) {
  if (error.message.includes('Network')) {
    // Retryable - keep in queue
    updateActionStatus(actionId, 'failed')
  } else {
    // Non-retryable (validation error, etc.)
    updateActionStatus(actionId, 'permanent')
    showErrorToast('Validation failed: ' + error.message)
  }
}
```

### 2. Server Returns Different ID

```javascript
// Server might return different structure
const response = await api.createBatch(batchData)

// Handle various response formats
const serverId = response.id || response.batchId || response.data.id

if (serverId !== tempId) {
  await mapTempIdToServerId(tempId, serverId, 'batch')
}
```

### 3. Duplicate Action Detection

```javascript
// Prevent duplicate actions in queue
const isDuplicate = pendingActions.some(action =>
  action.type === newAction.type &&
  action.endpoint === newAction.endpoint &&
  JSON.stringify(action.payload) === JSON.stringify(newAction.payload) &&
  Date.now() - action.timestamp < 5000 // Within 5 seconds
)

if (isDuplicate) {
  console.warn('Duplicate action detected, skipping')
  return
}
```

### 4. Out-of-Order Sync

Actions might sync out of order due to network conditions. We handle this:

```javascript
// Sort actions by timestamp before syncing
const sortedActions = pendingActions.sort((a, b) =>
  new Date(a.timestamp) - new Date(b.timestamp)
)

// Sync in order
for (const action of sortedActions) {
  await syncAction(action)
}
```

## Retry Strategy

### Exponential Backoff

```javascript
const retryConfig = {
  maxRetries: 5,
  initialDelay: 1000, // 1 second
  maxDelay: 30000,    // 30 seconds
  backoffMultiplier: 2
}

async function syncWithRetry(action, attempt = 1) {
  try {
    return await syncAction(action)
  } catch (error) {
    if (attempt >= retryConfig.maxRetries) {
      throw new Error('Max retries exceeded')
    }

    const delay = Math.min(
      retryConfig.initialDelay * Math.pow(retryConfig.backoffMultiplier, attempt - 1),
      retryConfig.maxDelay
    )

    await sleep(delay)
    return syncWithRetry(action, attempt + 1)
  }
}
```

### Manual Retry

Users can manually retry failed actions:

```javascript
const handleRetryFailed = async () => {
  const failedActions = pendingActions.filter(a => a.status === 'failed')
  
  for (const action of failedActions) {
    updateActionStatus(action.id, 'syncing')
    try {
      await syncAction(action)
      removePendingAction(action.id)
    } catch (error) {
      updateActionStatus(action.id, 'failed')
    }
  }
}
```

## Data Consistency

### Optimistic Updates

```javascript
// When user creates batch offline
dispatch(addBatch({
  id: tempId,
  ...batchData,
  status: 'pending',
  synced: false
}))

// UI immediately shows the batch
// When synced, update the batch
dispatch(updateBatch({
  oldId: tempId,
  newId: serverId,
  synced: true,
  status: 'verified'
}))
```

### Conflict Resolution

If the same batch is modified while offline and then synced:

```javascript
// Last-write-wins strategy
const serverBatch = await api.getBatch(batchId)
const localBatch = getLocalBatch(batchId)

if (serverBatch.updatedAt > localBatch.updatedAt) {
  // Server version is newer, use it
  dispatch(setBatch(serverBatch))
} else {
  // Local version is newer, update server
  await api.updateBatch(batchId, localBatch)
}
```

## Storage Schema

### IndexedDB Structure

```javascript
{
  pendingActions: [
    {
      id: "action-123",
      type: "POST",
      endpoint: "/produce/batches",
      payload: { ... },
      tempId: "temp-batch-123",
      status: "pending",
      timestamp: "2024-01-15T10:30:00Z",
      retryCount: 0,
      lastError: null
    }
  ],
  idMapping: [
    {
      tempId: "temp-batch-123",
      serverId: "batch-001",
      entityType: "batch",
      mappedAt: "2024-01-15T10:35:00Z"
    }
  ],
  localBatches: [
    // Local copies of batches for offline viewing
  ]
}
```

## Testing Scenarios

### Test Cases

1. **Create batch offline → Come online → Verify sync**
2. **Create multiple batches offline → Partial sync failure**
3. **Create batch → Navigate away → Return → Verify state**
4. **Network error during sync → Retry → Success**
5. **Temp ID → Sync → Verify ID mapping**
6. **Duplicate actions prevention**
7. **Out-of-order sync handling**
8. **Storage quota exceeded handling**

## UI Mockups/Flowcharts

### Offline State
```
┌─────────────────────────┐
│   Offline Banner        │
│  "You're offline..."    │
└─────────────────────────┘
┌─────────────────────────┐
│   Dashboard Content     │
│   (Cached Data)          │
└─────────────────────────┘
┌─────────────────────────┐
│   Action Queued Toast   │
│  "Will sync when online" │
└─────────────────────────┘
```

### Sync Progress
```
┌─────────────────────────┐
│   Sync Banner           │
│  "Syncing... 2/5"      │
│  [██████░░░░] 40%      │
└─────────────────────────┘
```

### Sync Complete
```
┌─────────────────────────┐
│   Success Toast         │
│  "✅ 5 actions synced"  │
└─────────────────────────┘
```

### Sync Failed
```
┌─────────────────────────┐
│   Error Toast           │
│  "❌ 2 actions failed"  │
│  [Retry] [Dismiss]      │
└─────────────────────────┘
```

## Best Practices

1. **Always queue actions when offline** - Never silently fail
2. **Provide clear feedback** - Users should know their actions are queued
3. **Handle conflicts gracefully** - Last-write-wins or merge strategy
4. **Limit queue size** - Prevent storage quota issues
5. **Clean up old actions** - Remove successfully synced actions after 24 hours
6. **Log sync errors** - For debugging and analytics
7. **Test edge cases** - Network interruptions, storage limits, etc.

## Future Enhancements

- Background sync API integration
- Conflict resolution UI
- Sync analytics dashboard
- Batch sync operations
- Compressed payload storage
- Sync progress per action

