# TrueRate Account Portal & Dashboard - Complete Specification

**Version:** 1.0  
**Last Updated:** October 2025  
**Purpose:** Central hub for all user activities - uploads, reports, monitoring, billing

---

## Table of Contents

1. [Portal Overview](#1-portal-overview)
2. [Information Architecture](#2-information-architecture)
3. [Dashboard Layout](#3-dashboard-layout)
4. [Navigation & Routing](#4-navigation--routing)
5. [User States & Permissions](#5-user-states--permissions)
6. [Key Pages](#6-key-pages)
7. [Account Management](#7-account-management)
8. [Billing Management](#8-billing-management)
9. [Mobile Responsive](#9-mobile-responsive)
10. [Technical Implementation](#10-technical-implementation)

---

## 1. Portal Overview

### 1.1 Purpose

The TrueRate Portal is the **single destination** for users to:
- Upload CSV files or connect Stripe
- View all their reports (preview + full)
- Access monitoring dashboard (if subscribed)
- Manage billing and account settings
- Return anytime to check optimization status
- Perform monthly uploads (CSV users)

### 1.2 Core Principle

**"One Portal, All Activities"**
- No scattered URLs or separate login portals
- All historical data in one place
- Unified navigation
- Consistent experience

### 1.3 User Journey

```
First Visit → Landing/Scan Page
    ↓
Upload/Connect → Processing
    ↓
Preview Report
    ↓
[Purchase] → Full Report
    ↓
[Activate Monitoring] → Dashboard
    ↓
Return Visits → Portal Dashboard (all activities accessible)
```

---

## 2. Information Architecture

### 2.1 Main Sections

```
/dashboard                    # Main portal home
├── /dashboard/overview       # Default view
├── /dashboard/reports        # All reports list
├── /dashboard/monitoring     # Monitoring (if active)
├── /dashboard/upload         # New scan/upload
├── /dashboard/account        # Account settings
└── /dashboard/billing        # Billing & invoices
```

### 2.2 URL Structure

**Primary Routes:**
```
/dashboard                    → Portal home (overview)
/dashboard/reports           → List all reports
/dashboard/reports/:id       → View specific report
/dashboard/monitoring        → Monitoring dashboard
/dashboard/upload            → Upload new CSV / connect Stripe
/dashboard/account           → Profile & settings
/dashboard/billing           → Payments & invoices
```

**Legacy Routes (redirect to dashboard):**
```
/report/:id                  → /dashboard/reports/:id
/scan                        → /dashboard/upload
/monitoring                  → /dashboard/monitoring
```

---

## 3. Dashboard Layout

### 3.1 Header Navigation

```
┌─────────────────────────────────────────────────────────────┐
│ [TrueRate Logo]                    [🔔] [Account ▼] [Help] │
└─────────────────────────────────────────────────────────────┘
```

**Elements:**
- **Logo:** Links to `/dashboard`
- **Notifications:** Bell icon with unread count
- **Account Dropdown:** Profile, Settings, Logout
- **Help:** Link to docs/support

### 3.2 Sidebar Navigation (Desktop)

```
┌──────────────────┐
│                  │
│ Overview         │
│ Reports          │
│ Monitoring  (*)  │  (* = if active)
│ Upload New       │
│                  │
│ ───────────      │
│ Account          │
│ Billing          │
│ Support          │
│                  │
└──────────────────┘
```

**Active States:**
- Current page highlighted
- "Monitoring" only visible if user has active monitoring
- Badge on "Upload New" if monthly upload is due

### 3.3 Mobile Navigation (Bottom Bar)

```
┌─────────────────────────────────────────────────────────────┐
│  [Overview] [Reports] [Upload] [Monitoring] [More ⋯]        │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Navigation & Routing

### 4.1 Deep Linking Strategy

**All pages support deep linking:**
- Users can bookmark any page
- Email links work correctly
- Browser back/forward works intuitively

**Session Persistence:**
```typescript
// Store last viewed page
localStorage.setItem('truerate_last_page', '/dashboard/reports/rpt_xyz');

// On login, redirect to last page or default to overview
const lastPage = localStorage.getItem('truerate_last_page') || '/dashboard';
router.push(lastPage);
```

### 4.2 Email Link Handling

**All emails include direct links:**
```
Preview Ready → /dashboard/reports/:scan_id?mode=preview
Report Ready → /dashboard/reports/:report_id
Monthly Report → /dashboard/monitoring?month=2025-10
Invoice Ready → /dashboard/billing/invoices/:invoice_id
```

**No Re-authentication Required:**
- Links work for 90 days
- Signed URLs with tokens
- Graceful fallback to login if expired

---

## 5. User States & Permissions

### 5.1 User States

```typescript
type UserState = 
  | 'new'                    // Never uploaded/connected
  | 'preview_only'           // Has preview, no purchase
  | 'report_purchased'       // Has full report
  | 'monitoring_trial'       // Monitoring trial active
  | 'monitoring_active'      // Paid monitoring
  | 'monitoring_paused'      // Paused for non-payment
  | 'monitoring_cancelled';  // User cancelled

interface UserAccount {
  state: UserState;
  stripe_connected: boolean;
  reports_count: number;
  monitoring_status: 'none' | 'trial' | 'active' | 'paused' | 'cancelled';
  csv_upload_due: boolean;  // For CSV users on monitoring
  last_upload_date: Date | null;
}
```

### 5.2 Permission Matrix

| Feature | New | Preview Only | Report Purchased | Monitoring |
|---------|-----|--------------|------------------|------------|
| Upload CSV | ✓ | ✓ | ✓ | ✓ |
| Connect Stripe | ✓ | ✓ | ✓ | ✓ |
| View Preview | - | ✓ | ✓ | ✓ |
| View Full Report | - | - | ✓ | ✓ |
| Download Exports | - | - | ✓ | ✓ |
| Monitoring Dashboard | - | - | - | ✓ |
| Monthly Uploads | - | - | - | ✓ (CSV only) |
| Billing Management | - | - | If purchased | ✓ |

---

## 6. Key Pages

### 6.1 Overview Page (`/dashboard/overview`)

**For New Users:**
```
┌─────────────────────────────────────────┐
│ Welcome to TrueRate!                    │
├─────────────────────────────────────────┤
│                                         │
│ Get started by analyzing your payment   │
│ processing:                             │
│                                         │
│ [Connect Stripe]  [Upload CSV]          │
│                                         │
│ How it works:                           │
│ 1. Connect or upload data               │
│ 2. Get free preview in 60 seconds       │
│ 3. Purchase full report (optional)      │
│                                         │
└─────────────────────────────────────────┘
```

**For Users with Reports:**
```
┌─────────────────────────────────────────┐
│ Dashboard Overview                      │
├─────────────────────────────────────────┤
│                                         │
│ Latest Report                           │
│ ┌─────────────────────────────────────┐ │
│ │ September 2025                      │ │
│ │ Score: 73/100                       │ │
│ │ Estimated Savings: $80K-$140K/year  │ │
│ │                                     │ │
│ │ [View Full Report]                  │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ Quick Actions                           │
│ [Upload New Scan]  [View All Reports]   │
│                                         │
└─────────────────────────────────────────┘
```

**For Monitoring Users:**
```
┌─────────────────────────────────────────┐
│ Dashboard Overview                      │
├─────────────────────────────────────────┤
│                                         │
│ Current Status (October 2025)           │
│ ┌──────┬──────┬──────┬──────┐          │
│ │Score │Saving│Rate  │Health│          │
│ ├──────┼──────┼──────┼──────┤          │
│ │ 86   │$46.2K│1.92% │ 86   │          │
│ │ ↑13  │↑22bps│      │ ↑13  │          │
│ └──────┴──────┴──────┴──────┘          │
│                                         │
│ [View Monitoring Dashboard]             │
│                                         │
│ Next Upload Due: Nov 1, 2025            │
│ [Upload October Data]                   │
│                                         │
└─────────────────────────────────────────┘
```

### 6.2 Reports Page (`/dashboard/reports`)

**List View:**
```
┌─────────────────────────────────────────┐
│ My Reports                              │
├─────────────────────────────────────────┤
│                                         │
│ [Upload New Scan]            [Sort ▼]   │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ September 2025                      │ │
│ │ Score: 73/100  •  $1,500 paid       │ │
│ │ Savings: $80K-$140K/year            │ │
│ │ [View Report] [Download PDF]        │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ August 2025                         │ │
│ │ Score: 68/100  •  Preview Only      │ │
│ │ Savings: $95K-$160K/year            │ │
│ │ [Purchase Report - $1,500]          │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ July 2025                           │ │
│ │ Score: 96/100  •  Already Optimized │ │
│ │ No issues found                     │ │
│ │ [View Preview]                      │ │
│ └─────────────────────────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

**Filters:**
- All Reports
- Full Reports Only
- Preview Only
- Monitoring Reports
- Date Range

### 6.3 Upload Page (`/dashboard/upload`)

```
┌─────────────────────────────────────────┐
│ Upload New Scan                         │
├─────────────────────────────────────────┤
│                                         │
│ Choose your method:                     │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │  🔗 Connect Stripe (Recommended)    │ │
│ │  Automatic analysis in 60 seconds   │ │
│ │  [Connect Stripe Account]           │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │  📄 Upload CSV File                 │ │
│ │  Works with any processor           │ │
│ │  [Choose File] or drag & drop       │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ Previous Connection:                    │
│ ✓ Stripe connected (account: acct_...) │
│ [Analyze Latest 90 Days]                │
│                                         │
└─────────────────────────────────────────┘
```

**For Monitoring Users (CSV):**
```
┌─────────────────────────────────────────┐
│ Monthly Upload - October 2025           │
├─────────────────────────────────────────┤
│                                         │
│ ⏰ Upload Due: Nov 1, 2025              │
│                                         │
│ Upload your October transaction CSV to  │
│ calculate this month's verified savings.│
│                                         │
│ [Drag & Drop October CSV]               │
│                                         │
│ Need help exporting?                    │
│ [View Export Guide for Your Processor]  │
│                                         │
└─────────────────────────────────────────┘
```

### 6.4 Monitoring Dashboard (`/dashboard/monitoring`)

**Only visible if user has active monitoring**

```
┌─────────────────────────────────────────┐
│ Monitoring Dashboard                    │
├─────────────────────────────────────────┤
│                                         │
│ [Oct 2025 ▼]  [CSV] [PDF] [Settings]   │
│                                         │
│ ┌──────┬──────┬──────┬──────┐          │
│ │Base  │Curr  │Saving│Health│          │
│ ├──────┼──────┼──────┼──────┤          │
│ │2.14% │1.92% │$46.2K│  86  │          │
│ │      │↓22bps│      │ ↑13  │          │
│ └──────┴──────┴──────┴──────┘          │
│                                         │
│ Savings by Category                     │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Level 2/3 Data       $21,000  [View]    │
│ Capture Timing       $13,000  [View]    │
│ AVS/ZIP             $10,000  [View]    │
│                                         │
│ Trend (Last 6 Months)                   │
│ [Line chart showing improvement]        │
│                                         │
│ [View Detailed Report]                  │
│                                         │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ Next Upload                             │
├─────────────────────────────────────────┤
│ Due: Nov 1, 2025                        │
│ [Upload October Data]                   │
└─────────────────────────────────────────┘
```

---

## 7. Account Management

### 7.1 Account Settings (`/dashboard/account`)

```
┌─────────────────────────────────────────┐
│ Account Settings                        │
├─────────────────────────────────────────┤
│                                         │
│ Profile                                 │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Name: [John Smith            ]          │
│ Email: [john@acme.com        ]          │
│ Company: [Acme Corporation   ]          │
│ Phone: [+1 555-123-4567      ]          │
│                                         │
│ [Update Profile]                        │
│                                         │
│ Data Source                             │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ ✓ Stripe Connected (acct_xyz)           │
│   Last sync: Oct 20, 2025               │
│   [Reconnect] [Disconnect]              │
│                                         │
│ Notification Preferences                │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ [✓] Email when report is ready          │
│ [✓] Email when upload is due            │
│ [✓] Monthly monitoring reports          │
│ [ ] Slack notifications                 │
│                                         │
│ [Save Preferences]                      │
│                                         │
│ Danger Zone                             │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ [Change Password]                       │
│ [Download All Data]                     │
│ [Delete Account]                        │
│                                         │
└─────────────────────────────────────────┘
```

### 7.2 Security Settings

```
┌─────────────────────────────────────────┐
│ Security                                │
├─────────────────────────────────────────┤
│                                         │
│ Password                                │
│ Last changed: Sep 15, 2025              │
│ [Change Password]                       │
│                                         │
│ Two-Factor Authentication               │
│ Status: Disabled                        │
│ [Enable 2FA]                            │
│                                         │
│ Active Sessions                         │
│ • Chrome on Mac (current)               │
│ • Safari on iPhone (2 hours ago)        │
│ [Sign Out All Other Sessions]           │
│                                         │
│ API Keys                                │
│ No API keys created                     │
│ [Generate API Key]                      │
│                                         │
└─────────────────────────────────────────┘
```

---

## 8. Billing Management

### 8.1 Billing Overview (`/dashboard/billing`)

```
┌─────────────────────────────────────────┐
│ Billing & Invoices                      │
├─────────────────────────────────────────┤
│                                         │
│ Current Plan                            │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Monitoring (Active)                     │
│ $1,000/mo base + 10% performance fee    │
│ Next billing: Nov 1, 2025               │
│                                         │
│ [Change Plan] [Cancel Monitoring]       │
│                                         │
│ Payment Method                          │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Visa •••• 4242                          │
│ Expires: 12/2026                        │
│                                         │
│ [Update Card] [Add Payment Method]      │
│                                         │
│ Billing History                         │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                         │
│ Oct 1, 2025  Monitoring (Oct)  $5,000   │
│              [Download Invoice]          │
│                                         │
│ Sep 15, 2025 Full Report      $1,500   │
│              [Download Receipt]          │
│                                         │
│ Sep 1, 2025  Monitoring (Sep)  $4,780   │
│              [Download Invoice]          │
│                                         │
│ [View All Invoices]                     │
│                                         │
└─────────────────────────────────────────┘
```

### 8.2 Invoice Detail Page

```
┌─────────────────────────────────────────┐
│ Invoice #INV-2025-10-001                │
├─────────────────────────────────────────┤
│                                         │
│ Date: Oct 1, 2025                       │
│ Due: Oct 1, 2025                        │
│ Status: PAID                            │
│                                         │
│ Bill To:                                │
│ Acme Corporation                        │
│ john@acme.com                           │
│                                         │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                         │
│ Description               Amount        │
│ ────────────────────────────────────    │
│ Monitoring Base Fee       $1,000.00     │
│ Performance Fee           $4,000.00     │
│   (10% of $46,200)                      │
│   Capped at: $5,000                     │
│                          ─────────      │
│ Subtotal                  $5,000.00     │
│ Tax (0%)                  $0.00         │
│                          ─────────      │
│ Total                     $5,000.00     │
│                                         │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                         │
│ Payment Method: Visa •••• 4242          │
│ Paid: Oct 1, 2025                       │
│                                         │
│ [Download PDF] [Print] [Email]          │
│                                         │
└─────────────────────────────────────────┘
```

### 8.3 Subscription Management

```
┌─────────────────────────────────────────┐
│ Manage Subscription                     │
├─────────────────────────────────────────┤
│                                         │
│ Current Plan: Monitoring (Growth)       │
│ Status: Active                          │
│ Started: Sep 15, 2025                   │
│ Next billing: Nov 1, 2025               │
│                                         │
│ Pricing                                 │
│ • Base: $1,000/month                    │
│ • Performance: 10% of verified savings  │
│ • Cap: $5,000/month                     │
│                                         │
│ Recent Charges                          │
│ • Oct 2025: $5,000 (at cap)             │
│ • Sep 2025: $4,780                      │
│                                         │
│ Actions                                 │
│ [Pause Monitoring]                      │
│ [Cancel Subscription]                   │
│                                         │
└─────────────────────────────────────────┘
```

**Cancel Flow:**
```
┌─────────────────────────────────────────┐
│ Cancel Monitoring                       │
├─────────────────────────────────────────┤
│                                         │
│ We're sorry to see you go!              │
│                                         │
│ Your monitoring will remain active      │
│ until: Nov 1, 2025                      │
│                                         │
│ After cancellation:                     │
│ • No more automatic analysis            │
│ • No monthly reports                    │
│ • Historical data remains accessible    │
│ • You can reactivate anytime            │
│                                         │
│ Why are you canceling?                  │
│ [ ] Too expensive                       │
│ [ ] Not seeing enough value             │
│ [ ] Already optimized                   │
│ [ ] Other: [____________]               │
│                                         │
│ [Keep Monitoring] [Confirm Cancellation]│
│                                         │
└─────────────────────────────────────────┘
```

---

## 9. Mobile Responsive

### 9.1 Mobile Navigation

**Bottom Tab Bar:**
```
┌─────────────────────────────────────────┐
│ [Home] [Reports] [Upload] [More]        │
└─────────────────────────────────────────┘
```

**More Menu:**
- Monitoring (if active)
- Account
- Billing
- Support
- Logout

### 9.2 Mobile Layout Adjustments

**Cards Stack Vertically:**
```
┌──────────────┐
│ Card 1       │
└──────────────┘
┌──────────────┐
│ Card 2       │
└──────────────┘
┌──────────────┐
│ Card 3       │
└──────────────┘
```

**Tables Become Lists:**
- Desktop: Multi-column table
- Mobile: Single-column cards

**Charts Scale Down:**
- Hide legend on small screens
- Simplify axes
- Touch-friendly tooltips

---

## 10. Technical Implementation

### 10.1 State Management

```typescript
// Global app state
interface AppState {
  user: {
    id: string;
    email: string;
    name: string;
    company: string;
    state: UserState;
  };
  
  account: {
    stripe_connected: boolean;
    stripe_account_id: string | null;
    reports_count: number;
    monitoring_status: MonitoringStatus;
    csv_upload_due: boolean;
    last_activity: Date;
  };
  
  reports: Report[];
  currentReport: Report | null;
  
  monitoring: {
    active: boolean;
    current_month: string;
    dashboard_data: MonitoringDashboard | null;
  };
  
  billing: {
    payment_methods: PaymentMethod[];
    invoices: Invoice[];
    subscription: Subscription | null;
  };
}
```

### 10.2 API Endpoints

**Account Management:**
```
GET    /api/v1/account              # Get account details
PUT    /api/v1/account              # Update profile
POST   /api/v1/account/password     # Change password
DELETE /api/v1/account              # Delete account

GET    /api/v1/account/notifications # Get notification settings
PUT    /api/v1/account/notifications # Update notifications

POST   /api/v1/account/stripe/connect   # Connect Stripe
DELETE /api/v1/account/stripe/disconnect # Disconnect Stripe
```

**Reports Management:**
```
GET    /api/v1/reports              # List all reports
GET    /api/v1/reports/:id          # Get specific report
POST   /api/v1/reports/:id/purchase # Purchase full report
DELETE /api/v1/reports/:id          # Delete report
```

**Monitoring:**
```
GET    /api/v1/monitoring/status    # Check monitoring status
POST   /api/v1/monitoring/activate  # Activate monitoring
DELETE /api/v1/monitoring/cancel    # Cancel monitoring
PUT    /api/v1/monitoring/pause     # Pause monitoring

GET    /api/v1/monitoring/dashboard?month=2025-10
POST   /api/v1/monitoring/upload    # Upload monthly CSV
```

**Billing:**
```
GET    /api/v1/billing/overview         # Billing summary
GET    /api/v1/billing/invoices         # List invoices
GET    /api/v1/billing/invoices/:id     # Get invoice details
GET    /api/v1/billing/payment-methods  # List payment methods
POST   /api/v1/billing/payment-methods  # Add payment method
DELETE /api/v1/billing/payment-methods/:id # Remove method
PUT    /api/v1/billing/payment-methods/:id/default # Set default
```

### 10.3 Authentication & Sessions

```typescript
// JWT-based authentication
interface AuthToken {
  user_id: string;
  email: string;
  role: 'user' | 'partner' | 'admin';
  exp: number;
}

// Session management
const SESSION_DURATION = 30 * 24 * 60 * 60; // 30 days
const REFRESH_TOKEN_DURATION = 90 * 24 * 60 * 60; // 90 days

// Auto-refresh before expiry
setInterval(() => {
  if (tokenExpiresIn(token) < 5 * 60) { // Less than 5 minutes
    refreshAuthToken();
  }
}, 60 * 1000); // Check every minute
```

### 10.4 Data Caching Strategy

```typescript
// Cache configuration
const CACHE_STRATEGY = {
  account: {
    ttl: 5 * 60, // 5 minutes
    invalidate_on: ['account_update', 'stripe_connect']
  },
  reports_list: {
    ttl: 10 * 60, // 10 minutes
    invalidate_on: ['new_report', 'report_purchase']
  },
  report_detail: {
    ttl: 60 * 60, // 1 hour
    invalidate_on: ['report_update']
  },
  monitoring_dashboard: {
    ttl: 15 * 60, // 15 minutes
    invalidate_on: ['new_upload', 'monitoring_update']
  },
  billing: {
    ttl: 30 * 60, // 30 minutes
    invalidate_on: ['payment', 'subscription_change']
  }
};
```

### 10.5 Real-Time Updates

```typescript
// WebSocket connection for real-time updates
const ws = new WebSocket('wss://app.truerate.com/ws');

ws.on('message', (event) => {
  const { type, data } = JSON.parse(event.data);
  
  switch(type) {
    case 'report_ready':
      showNotification('Your report is ready!');
      invalidateCache('reports_list');
      break;
      
    case 'upload_due':
      showBanner('Monthly upload due soon');
      updateUploadStatus(data);
      break;
      
    case 'monitoring_update':
      invalidateCache('monitoring_dashboard');
      refreshMonitoringData();
      break;
      
    case 'payment_received':
      showNotification('Payment processed');
      invalidateCache('billing');
      break;
  }
});
```

### 10.6 Performance Optimization

**Code Splitting:**
```typescript
// Lazy load heavy components
const MonitoringDashboard = lazy(() => import('./MonitoringDashboard'));
const BillingManager = lazy(() => import('./BillingManager'));
const ReportViewer = lazy(() => import('./ReportViewer'));

// Preload on hover
<Link 
  to="/dashboard/monitoring"
  onMouseEnter={() => MonitoringDashboard.preload()}
>
  Monitoring
</Link>
```

**Data Pagination:**
```typescript
// Infinite scroll for reports list
const { data, fetchMore } = useInfiniteQuery(
  'reports',
  ({ pageParam = 1 }) => fetchReports(pageParam),
  {
    getNextPageParam: (lastPage) => lastPage.nextPage
  }
);
```

### 10.7 Error Handling

```typescript
// Global error boundary
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    // Log to error tracking service
    Sentry.captureException(error, { extra: errorInfo });
    
    // Show user-friendly message
    this.setState({ hasError: true });
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}

// API error handling
const handleApiError = (error) => {
  if (error.status === 401) {
    // Session expired
    logout();
    router.push('/login');
  } else if (error.status === 403) {
    // No access
    showError('You don't have permission to access this');
  } else if (error.status === 402) {
    // Payment required
    router.push('/dashboard/billing');
  } else {
    // Generic error
    showError(error.message);
  }
};
```

---

## 11. User Onboarding

### 11.1 First-Time User Experience

```
┌─────────────────────────────────────────┐
│ Welcome to TrueRate! 👋                 │
├─────────────────────────────────────────┤
│                                         │
│ Let's get started:                      │
│                                         │
│ [1] Connect Stripe or Upload CSV        │
│     Get your first analysis             │
│                                         │
│ [2] Review Free Preview                 │
│     See optimization opportunities      │
│                                         │
│ [3] Purchase Full Report (Optional)     │
│     Get detailed breakdown              │
│                                         │
│ [Start Now]  [Take a Tour]              │
│                                         │
└─────────────────────────────────────────┘
```

### 11.2 Feature Discovery

**Tooltips & Hints:**
- First upload: "Upload your transaction data to get started"
- First report: "Click here to see your full report"
- Monitoring available: "Enable monitoring to track progress"

**Progress Indicators:**
```
Your Setup Progress: 60%
✓ Account created
✓ Data uploaded
⏳ Review preview
○ Purchase report (optional)
○ Enable monitoring (optional)
```

---

## 12. Analytics & Tracking

### 12.1 Key Metrics

**User Engagement:**
- Daily/Weekly/Monthly Active Users (DAU/WAU/MAU)
- Time spent in portal
- Pages per session
- Return visit rate

**Feature Usage:**
- Reports viewed
- Uploads completed
- Monitoring activations
- Billing page visits

**Conversion Funnel:**
```
Portal Visit → Upload → Preview → Purchase → Monitoring
     100%       70%      85%       45%         32%
```

### 12.2 Event Tracking

```typescript
// Track key events
analytics.track('portal_viewed', { page: 'overview' });
analytics.track('report_viewed', { report_id, type: 'full' });
analytics.track('upload_started', { method: 'csv' });
analytics.track('monitoring_activated', { plan: 'growth' });
analytics.track('billing_viewed', { has_subscription: true });
```

---

## 13. Support & Help

### 13.1 In-App Support

**Help Button (Always Visible):**
- Search documentation
- Contact support
- View status page
- Submit feedback

**Contextual Help:**
- Tooltips on hover
- "?" icons next to complex features
- "Need help?" links on error pages

### 13.2 Support Ticket System

```
┌─────────────────────────────────────────┐
│ Get Help                                │
├─────────────────────────────────────────┤
│                                         │
│ What can we help you with?              │
│                                         │
│ [ ] Upload issue                        │
│ [ ] Report question                     │
│ [ ] Billing issue                       │
│ [ ] Account problem                     │
│ [ ] Other                               │
│                                         │
│ Describe your issue:                    │
│ [________________________]              │
│ [________________________]              │
│                                         │
│ Attach screenshot (optional):           │
│ [Choose File]                           │
│                                         │
│ [Submit Ticket]                         │
│                                         │
│ Expected response time: < 24 hours      │
│                                         │
└─────────────────────────────────────────┘
```

---

## 14. Testing Checklist

### 14.1 Functional Testing

- [ ] User can log in/out successfully
- [ ] All navigation links work
- [ ] Upload CSV works (all processors)
- [ ] Stripe connection works
- [ ] Reports display correctly
- [ ] Monitoring dashboard loads
- [ ] Billing information accurate
- [ ] Account settings update
- [ ] Payment methods manage correctly
- [ ] Invoices download as PDF

### 14.2 User Flow Testing

- [ ] New user onboarding flow
- [ ] Upload → Preview → Purchase → Report
- [ ] Monitoring activation flow
- [ ] Monthly upload reminder flow (CSV)
- [ ] Subscription cancellation flow
- [ ] Return user experience

### 14.3 Performance Testing

- [ ] Page load time < 2 seconds
- [ ] API response time < 500ms
- [ ] Charts render smoothly
- [ ] Infinite scroll works smoothly
- [ ] No memory leaks
- [ ] Works offline (graceful degradation)

### 14.4 Security Testing

- [ ] Authentication required for all pages
- [ ] Session timeout works
- [ ] XSS protection in place
- [ ] CSRF tokens validated
- [ ] SQL injection prevented
- [ ] File upload validation
- [ ] Rate limiting enforced

---

**End of Account Portal & Dashboard Specification**

**Version:** 1.0  
**Last Updated:** October 2025  
**Next Review:** January 2026
