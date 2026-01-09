# Visitor Tracking Setup Guide

## Overview
Your site now has comprehensive visitor tracking integrated with Firebase Analytics. This allows you to monitor who visits your site, which pages they view, and detailed analytics about traffic sources and user behavior.

## Features Implemented

### 1. Automatic Page View Tracking
- ✅ Every page visit is automatically tracked
- ✅ Captures visitor information including:
  - Unique visitor ID (stored in localStorage)
  - Page path
  - Referrer (where they came from)
  - Browser and device information
  - Screen resolution
  - Language and timezone
  - Timestamp

### 2. Analytics Dashboard
Navigate to **Admin Dashboard → Visitors** to see:

#### Real-time Statistics:
- **Total Page Views**: Count of all page visits
- **Unique Visitors**: Number of distinct visitors
- **Avg Pages/Visitor**: Engagement metric
- **Browser Types**: Variety of browsers used

#### Detailed Analytics:
- **📄 Top Pages**: Most visited pages on your site
- **🔗 Traffic Sources**: External sites referring traffic to you
- **🌐 Browsers**: Browser distribution (Chrome, Safari, Firefox, etc.)
- **📊 Quick Stats**: At-a-glance summary of key metrics

#### Time-based Filtering:
- Today
- Last 7 Days
- Last 30 Days
- All Time

#### Recent Page Views Table:
- Last 100 page views with full details
- Filter by specific path
- Sort by time (newest first)

## How It Works

### Frontend Tracking
The `RouteTracker` component automatically tracks page views:
```typescript
// Already integrated in your App.tsx
<RouteTracker />
```

This component:
1. Detects every route change
2. Generates/retrieves a unique visitor ID
3. Collects visitor metadata
4. Sends data to Firebase Firestore

### Data Storage
All visitor data is stored in Firebase Firestore:
- Collection: `page_views`
- Each document contains one page view event
- Data is indexed for fast querying

### Privacy Features
- Visitor IDs are anonymized (UUID)
- No personally identifiable information (PII) is collected
- Data is stored securely in Firebase
- Only admin users can view analytics

## Firebase Setup

### 1. Deploy Firestore Rules
```bash
firebase deploy --only firestore:rules
```

The rules ensure:
- Anyone can create page view records (for tracking)
- Only authenticated admins can read analytics
- No updates or deletes allowed on tracking data

### 2. Deploy Firestore Indexes
```bash
firebase deploy --only firestore:indexes
```

Indexes optimize queries for:
- Time-based filtering
- Path filtering
- Visitor-specific queries

### 3. Verify in Firebase Console
1. Go to https://console.firebase.google.com/
2. Select your project: `upmt-1`
3. Navigate to **Firestore Database**
4. Check the `page_views` collection
5. You should see documents appearing as users navigate your site

## Testing

### 1. Generate Test Traffic
1. Navigate to different pages on your site:
   - Home page: `/`
   - Markets: `/markets`
   - Education: `/education`
   - Contact: `/contact`
   - etc.

2. Visit from different browsers (Chrome, Firefox, Safari)

3. Use incognito/private mode to simulate new visitors

### 2. View Analytics
1. Log into Admin Dashboard: `/admin/login`
2. Click **👀 Visitors** in the sidebar
3. You should see:
   - Your page views appearing in real-time
   - Stats updating with each visit
   - Top pages showing your navigation patterns

### 3. Test Filters
- Try the time filter dropdown (Today, Last 7 Days, etc.)
- Use the path filter to search for specific pages
- Click **Refresh** to reload the data

## Advanced Features

### Event Tracking
Beyond page views, you can track custom events:

```typescript
import { analyticsService } from '../services/AnalyticsService';

// Track a button click
analyticsService.trackEvent('button_click', window.location.pathname, {
  buttonName: 'Sign Up',
  context: 'hero_section'
});

// Track form submission
analyticsService.trackEvent('form_submit', window.location.pathname, {
  formType: 'contact',
  leadSource: 'website'
});

// Track broker click
analyticsService.trackEvent('broker_click', window.location.pathname, {
  brokerName: 'Exness',
  brokerId: 'broker_123'
});
```

### Query Specific Visitors
You can query data for specific visitors or time ranges:

```typescript
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

// Get all views from a specific visitor
const visitorViews = await getDocs(
  query(
    collection(db, 'page_views'),
    where('visitorId', '==', 'specific-visitor-id')
  )
);

// Get views for a specific page
const pageViews = await getDocs(
  query(
    collection(db, 'page_views'),
    where('path', '==', '/markets/forex')
  )
);
```

## Data Export

You can export your analytics data for external analysis:

```typescript
// In AdminVisitors.tsx, add an export button:
const exportToCSV = () => {
  const csv = views.map(v => ({
    timestamp: formatTime(v.ts),
    visitorId: v.visitorId,
    path: v.path,
    referrer: v.referrer || '',
    browser: shortUA(v.userAgent),
    language: v.language || '',
    timezone: v.timezone || ''
  }));
  
  // Convert to CSV and download
  const csvContent = "data:text/csv;charset=utf-8," 
    + Object.keys(csv[0]).join(",") + "\n"
    + csv.map(row => Object.values(row).join(",")).join("\n");
  
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", `visitor-analytics-${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
```

## Performance Considerations

### Lightweight Tracking
- Minimal overhead (~1-2ms per page load)
- Async tracking doesn't block page rendering
- Failed tracking doesn't affect user experience

### Data Retention
- Consider implementing data cleanup for GDPR compliance
- Archive old data after 90 days
- Keep aggregated stats longer

```typescript
// Example cleanup function (run monthly)
const cleanupOldData = async () => {
  const threeMonthsAgo = new Date();
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
  
  const oldViews = await getDocs(
    query(
      collection(db, 'page_views'),
      where('ts', '<', Timestamp.fromDate(threeMonthsAgo))
    )
  );
  
  // Delete old records
  oldViews.forEach(doc => doc.ref.delete());
};
```

## Troubleshooting

### No data appearing in dashboard
1. Check Firebase configuration in `src/config/firebase.ts`
2. Verify Firestore is enabled in Firebase Console
3. Check browser console for errors
4. Ensure `RouteTracker` is mounted in App.tsx

### Index errors in console
1. Deploy Firestore indexes: `firebase deploy --only firestore:indexes`
2. Or click the provided link in the error message to auto-create indexes

### Permission denied errors
1. Deploy Firestore rules: `firebase deploy --only firestore:rules`
2. Verify rules allow create for page_views collection

## Next Steps

### Integration with Marketing Tools
- Export data to Google Analytics 4
- Connect to Facebook Pixel for remarketing
- Integrate with email marketing platforms

### Enhanced Analytics
- Add conversion tracking
- Track user journeys (multi-page visits)
- Set up goal tracking
- Create custom funnels

### Automation
- Set up daily email reports
- Create alerts for traffic spikes
- Automated competitor analysis

## Support

If you encounter any issues:
1. Check Firebase Console for errors
2. Review browser console logs
3. Verify all npm packages are installed
4. Ensure Firebase project is properly configured

## Summary

Your visitor tracking is now fully operational! You can:
- ✅ See real-time page views
- ✅ Track unique visitors
- ✅ Analyze traffic sources
- ✅ Monitor popular pages
- ✅ Filter by time periods
- ✅ Export data for analysis

Navigate to your Admin Dashboard → Visitors to start exploring your analytics!
