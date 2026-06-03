# Invoq Figma Design System - Generation Brief

## Project: Invoq Invoicing App Design System

**Goal**: Create a complete Figma design system for a bold, modern invoicing application for Indian businesses.

## Design Language
- **Style**: Bold, warm, modern (Stripe/Razorpay quality)
- **Colors**: Orange (#E8621A) primary, Cream (#FAF6F0) backgrounds, Charcoal (#1C1A17) text
- **Typography**: Bold headings, generous spacing, confident
- **Features**: GST support, ₹ rupee formatting, WhatsApp/Email integration

## 4 Pages to Create

### Page 1: FOUNDATIONS
- Color palette: 12 colors (Orange, Cream, Charcoal, Gold, Green, Red, Blue)
- Typography: 9 text styles from Display Hero (48px) to Small (12px)
- Spacing scale: 4px to 96px
- Border radius tokens
- Shadow styles

### Page 2: COMPONENT LIBRARY
**Buttons**: Primary (orange), Secondary (cream+border), Ghost, Destructive
- Sizes: Small (32px), Medium (40px), Large (48px), Icon (40x40)
- States: Default, Hover, Disabled, Loading

**Form Elements**:
- Text Input with label, helper, error states
- Amount Input with ₹ prefix
- All with focus rings

**Status Badges** (pill-shaped):
- Draft (gray), Sent (blue), Viewed (gold), Paid (green), Overdue (red), Cancelled (gray)

**Cards**:
- Invoice Card (list & grid views) - shows invoice #, customer, amount, date, status
- Metric/KPI Card - title, large value, optional icon, trend indicator

**Navigation**:
- Floating Action Button (56px circle, orange, plus icon)
- Bottom Tab Bar (4 tabs: Home, Bills, Customers, Profile)
- Sidebar (240px, white background)

### Page 3: MOBILE SCREENS (375px width)

**Screen 1: Splash/Onboarding**
- Large "Invoq" wordmark (center)
- Tagline: "Send bills. Get paid. Stay sharp."
- Subtle orange geometric pattern background
- Orange CTA button "Get Started"
- "Already have account? Sign in" link

**Screen 2: Home Dashboard**
- Greeting: "Good morning, Raj 👋" + notification bell
- 3 metric cards: Total Sent, Pending (orange), Paid This Month
- Quick actions: [+ New Invoice] [📋 Customers] [📦 Products]
- Recent invoices list (3-4 cards)
- Orange FAB with + icon
- Bottom tabs

**Screen 3: Invoice Builder**
- Step indicator: 1. Details → 2. Items → 3. Review
- Customer dropdown (with "+ Add new")
- Date pickers (Invoice date, Due date)
- Invoice # (auto-generated)
- Notes textarea
- "Next: Add Items →" button

**Screen 4: Bill Preview**
- Full invoice mockup:
  - Business logo + name + GST #
  - Customer details
  - Line items table
  - Subtotal, GST (18%), Total in ₹
  - Bold amounts with tabular numbers
- "Edit" button
- [Save as Draft] [Send Invoice →] buttons

**Screen 5: Send Modal**
- Bottom sheet: "Send Invoice #INV-0042"
- 3 large option cards:
  - 💬 WhatsApp (green accent)
  - 📧 Email (blue accent)
  - 💬 SMS (charcoal accent)
- "Copy link" option
- Orange "Send" button

**Screen 6: Customer View (Magic Link)**
- Clean invoice display
- Sender's logo prominent
- Full invoice details
- Large "Pay Now" button
- "Download PDF" option
- "Powered by Invoq" footer

### Page 4: DESKTOP DASHBOARD (1440px)

**Layout**: Sidebar (240px) + Main content

**Sidebar**:
- Invoq logo top
- Nav: Dashboard, Invoices, Quotations, Customers, Products, Settings
- Active state: Orange 100 bg, Orange 500 text
- Bottom: User avatar, business name, "Upgrade to Pro"

**Main Content**:
- Header: "Good morning, [Name]" + date + "New Invoice" button (orange)
- 4 KPI cards: Total Revenue, Invoices Sent, Paid, Overdue
- Two columns:
  - Left (60%): Invoices table
    - Columns: Invoice#, Customer, Date, Amount (₹), Status, Actions
    - Zebra striping optional
    - Row hover: subtle orange tint
  - Right (40%): 
    - Payment status donut chart
    - Top customers list

**Style Notes**:
- Cream page background
- White cards with subtle borders
- Orange accents throughout
- Generous padding (16-24px)
- Data-dense but clean

## Icon Library
Use Lucide icons: FileText, Send, Mail, MessageCircle (WhatsApp), Download, Plus, Eye, CheckCircle2, AlertCircle, User, Settings, etc.

## Key Requirements
- All amounts in Indian Rupee (₹) with proper formatting (1,23,456.78)
- GST breakdown support (typically 18%)
- Tabular number formatting for amounts
- Mobile-first (60% of users are mobile)
- Accessibility: 4.5:1 contrast, keyboard navigation, focus states

## Reference Implementation
- Code: `/workspaces/default/code/src/app/components/invoq/`
- Styles: `/workspaces/default/code/src/styles/theme.css`
- Full spec: `/workspaces/default/code/FIGMA_DESIGN_SPEC.md`
