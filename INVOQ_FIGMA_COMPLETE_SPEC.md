# Invoq Design System - Complete Figma Specification

## Project Overview
Create a comprehensive Figma design file named "Invoq Invoicing App Design System" with 5 distinct pages. This is a separate file from the current Make application, dedicated specifically to the Invoq invoicing app design system.

**Design Philosophy**: Bold, warm, modern (Stripe/Razorpay quality). Mobile-first (60% users on mobile), accessibility-focused (4.5:1 contrast minimum), Indian business context (GST, rupee formatting).

---

## PAGE 1: FOUNDATIONS

### Color Swatches (with labels)
Create color swatches showing each color with its name and hex code:

**Primary Palette:**
- Orange 500: #E8621A (Primary CTA, brand)
- Orange 400: #F07540 (Hover states)
- Orange 100: #FDF0E8 (Light backgrounds, subtle highlights)

**Neutral Palette:**
- Cream: #FAF6F0 (Page backgrounds)
- Charcoal 900: #1C1A17 (Primary text, headings)
- Charcoal 600: #4A4641 (Secondary text, labels)
- Charcoal 300: #9C9890 (Placeholder text, disabled)
- White: #FFFFFF (Cards, inputs)

**Accent Palette:**
- Gold 400: #C9A84C (Premium features, "viewed" status)
- Green 500: #1E9E6B (Success, "paid" status)
- Red 500: #D94040 (Error, "overdue" status)
- Blue 500: #2563EB (Info, "sent" status)

### Typography Scale
Display each text style with sample text showing the style name:

1. **Display Hero**: 48px, Bold (700), Line height 52.8px, Letter spacing -0.96px
   - Sample: "Send bills. Get paid."
2. **H1**: 32px, Semibold (600), Line height 41.6px, Letter spacing -0.32px
   - Sample: "Dashboard Overview"
3. **H2**: 24px, Semibold (600), Line height 31.2px, Letter spacing -0.24px
   - Sample: "Recent Invoices"
4. **H3**: 18px, Medium (500), Line height 25.2px
   - Sample: "Invoice Details"
5. **Body Large**: 16px, Regular (400), Line height 25.6px
   - Sample: "This is body large text for important content"
6. **Body Default**: 14px, Regular (400), Line height 21px
   - Sample: "This is the default body text used throughout"
7. **Body Small**: 12px, Regular (400), Line height 18px
   - Sample: "Small text for captions and helper text"
8. **Label Bold**: 12px, Semibold (600), Line height 18px, Letter spacing 0.72px, UPPERCASE
   - Sample: "SECTION HEADER"
9. **Mono Amount**: 16px, Regular (400), Line height 25.6px, Tabular numbers
   - Sample: "₹1,23,456.78"

### Spacing Scale Visual
Create visual bars showing each spacing value:
- 4px (space-1)
- 8px (space-2)
- 12px (space-3)
- 16px (space-4)
- 20px (space-5)
- 24px (space-6)
- 32px (space-8)
- 40px (space-10)
- 48px (space-12)
- 64px (space-16)
- 80px (space-20)
- 96px (space-24)

### Border Radius Examples
Show rectangles with different corner radii:
- 4px radius - "Input fields"
- 8px radius - "Cards (default)"
- 12px radius - "Modals, large containers"
- 20px radius - "Pills, badges, fully rounded"

### Shadow Examples
Show cards demonstrating each shadow:
- **Subtle SM**: 0 1px 2px 0 rgba(28, 26, 23, 0.05)
- **Subtle MD**: Two layers - 0 4px 6px -1px rgba(28, 26, 23, 0.08) + 0 2px 4px -2px rgba(28, 26, 23, 0.04)
- **Elevated Card**: Two layers - 0 10px 15px -3px rgba(28, 26, 23, 0.1) + 0 4px 6px -4px rgba(28, 26, 23, 0.05)

---

## PAGE 2: COMPONENT LIBRARY

### 1. Button Component (with all variants)
Create a component set with the following variant properties:

**Variant**: Primary | Secondary | Ghost | Destructive
**Size**: Small | Medium | Large | Icon
**State**: Default | Hover | Active | Disabled | Loading

**Specifications:**

**Primary Button (Medium/Default):**
- Width: Hug contents
- Height: 40px
- Padding: 0px 16px
- Gap: 8px (between icon and text)
- Background: Orange 500 (#E8621A)
- Border radius: 8px
- Text: "Button Text" (14px, Medium weight)
- Text color: White
- Shadow: Subtle SM

**Size Variations:**
- Small: H 32px, Padding 0px 12px, Text 12px
- Medium: H 40px, Padding 0px 16px, Text 14px
- Large: H 48px, Padding 0px 24px, Text 16px
- Icon: 40x40px square, no text, just icon (20px)

**State Variations:**
- Default: As specified
- Hover: Background Orange 400
- Active: Background Orange 500, slight scale 0.98
- Disabled: Opacity 50%
- Loading: Show spinner icon, dim background

**Variant Specifications:**
- **Secondary**: BG Cream, Border 2px Orange 500, Text Charcoal 900, Hover BG Orange 100
- **Ghost**: BG Transparent, Text Orange 500, Hover BG Orange 100
- **Destructive**: BG Red 500, Text White, Hover BG #C23838

### 2. Input Component
**Variant**: Text | Amount
**State**: Default | Focus | Error | Success | Disabled
**Has Label**: True | False
**Has Helper**: True | False

**Base Structure:**
- Container width: 320px (hug height)
- Label (if shown): "Label" (12px, Semibold, Charcoal 900)
- Gap: 6px
- Input field: H 40px, Padding 8px 12px, Border 1px rgba(28, 26, 23, 0.12), Radius 4px, BG White
- Placeholder: "Enter text" (14px, Charcoal 300)
- Helper text (if shown): "Helper text" (12px, Charcoal 600)

**State Variations:**
- Focus: Border 2px Orange 500, add orange glow
- Error: Border 2px Red 500, helper text in Red 500
- Success: Border 2px Green 500
- Disabled: Opacity 50%

**Amount Input Variant:**
- Add "₹" prefix inside input (left side)
- Text alignment: Right
- Use Mono/Amount text style

### 3. Status Badge Component
**Variant**: Draft | Sent | Viewed | Paid | Overdue | Cancelled

All badges are pill-shaped:
- Padding: 4px 10px
- Border radius: 20px (pill)
- Text: Label/Bold style (12px, 600 weight, uppercase, 0.72px tracking)

**Badge Specifications:**
- Draft: BG #F5F5F5, Text Charcoal 600
- Sent: BG #EFF6FF, Text Blue 500
- Viewed: BG #FEFCE8, Text Gold 400
- Paid: BG #F0FDF4, Text Green 500
- Overdue: BG #FEF2F2, Text Red 500
- Cancelled: BG #F5F5F5, Text Charcoal 600

### 4. Invoice Card Component
**Variant**: List | Grid

**List View (Horizontal):**
- Width: 800px, Height: Hug
- Padding: 16px
- Background: White
- Border: 1px rgba(28, 26, 23, 0.12)
- Radius: 8px
- Layout: Horizontal, space between

Content sections:
- Left: Invoice# "INV-0042" (16px Semi), Customer "Acme Corp" (14px), Date "Dec 15, 2025" (12px)
- Center: Status Badge
- Right: Amount "₹45,000" (18px Semi Mono), Action icons (View/Download/Send 20px)

**Grid View (Vertical):**
- Width: 280px, Height: Hug
- Same content arranged vertically
- Gap: 12px

### 5. Metric Card Component
**Has Icon**: True | False
**Has Trend**: True | False

Base structure:
- Width: 280px, Height: Hug
- Padding: 16px
- Background: White
- Border: 1px rgba(28, 26, 23, 0.12)
- Radius: 8px

Content:
- Header: Title "Total Revenue" (14px Charcoal 600) | Optional Icon (20px Orange 500 in 36px Orange 100 circle)
- Value: "₹2,45,000" (24px Semi Mono Charcoal 900)
- Trend (optional): "↑ 12% from last month" (12px Green 500 or Red 500)

### 6. Floating Action Button (FAB)
Single component:
- Size: 56x56px circle
- Background: Orange 500
- Shadow: Elevated Card
- Icon: Plus (24px, White, center)

States:
- Default: Orange 500
- Hover: Orange 400, larger shadow
- Active: Scale 0.95

### 7. Bottom Tab Bar (Mobile Nav)
Single component:
- Width: 375px, Height: 64px
- Background: White
- Border top: 1px rgba(28, 26, 23, 0.12)
- 4 tabs (equal width):
  1. Home (home icon)
  2. Bills (file-text icon)
  3. Customers (users icon)
  4. Profile (user icon)

Tab item:
- Auto-layout vertical, center aligned, Gap 4px
- Icon: 24px
- Label: 10px
- Active: Orange 500
- Inactive: Charcoal 600

### 8. Sidebar Navigation (Desktop)
Component:
- Width: 240px, Height: 800px
- Background: White
- Border right: 1px rgba(28, 26, 23, 0.12)
- Padding: 24px 0px

Nav items (6 items):
1. Dashboard
2. Invoices
3. Customers
4. Products
5. Reports
6. Settings

Nav item component:
- Width: 240px, Height: 44px
- Padding: 0px 24px
- Gap: 12px
- Icon: 20px | Text: 14px Medium

States:
- Active: BG Orange 100, Icon & Text Orange 500
- Inactive: BG Transparent, Icon & Text Charcoal 600
- Hover: BG rgba(232, 98, 26, 0.05)

---

## PAGE 3: MOBILE SCREENS (375px width)

### Screen 1: Splash / Onboarding
**Frame**: 375 x 812px, BG Cream

Content (centered):
- Subtle orange geometric pattern background (abstract shapes)
- "Invoq" wordmark (Display Hero, Charcoal 900)
- Tagline: "Send bills. Get paid. Stay sharp." (Body Large, Charcoal 600)
- "Get Started" button (Primary, Large)
- "Already have account? Sign in" link (Body Small, Orange 500)

Spacing: Top padding 120px, Content gap 24px, Bottom 80px

### Screen 2: Home Dashboard
**Frame**: 375 x 812px, BG Cream

Header (padding 20px):
- "Good morning, Priya" (H2, Charcoal 900)
- Notification bell icon (right aligned)
- Date: "Monday, Dec 15" (Body Small, Charcoal 600)

Metric Cards (padding 20px, gap 16px):
1. "Total Revenue" - ₹2,45,000 - ↑ 12%
2. "Pending" - ₹45,000
3. "Paid This Month" - ₹2,00,000

Quick Actions (2x2 grid):
- "QUICK ACTIONS" heading (Label Bold)
- New Invoice (orange), Add Customer (blue), View Reports (green), Settings (gray)

Recent Invoices:
- "RECENT INVOICES" heading
- 3 Invoice Cards (Grid view)

FAB: Bottom-right, 20px from edges
Bottom Tab Bar: Home tab active (orange)

### Screen 3: Invoice Builder
**Frame**: 375 x 812px, BG Cream

Header:
- Back button + "New Invoice" (H3)

Step Indicator:
- 4 steps: "Details" (active), "Items", "Notes", "Review"
- Progress: 1/4

Form (padding 20px, gap 16px):
- Customer dropdown (with "+ Add new" option)
- Invoice Date picker
- Due Date picker
- Invoice Number input (pre-filled: "INV-0043")

Line Items Section:
- "LINE ITEMS" heading (Label Bold)
- Item rows:
  - Description input
  - Quantity input (number)
  - Rate input (₹ prefix)
  - Amount display (calculated, read-only)
- "+ Add Item" button (Ghost)

Bottom Actions (fixed):
- "Save Draft" (Secondary)
- "Continue" (Primary)

### Screen 4: Bill Preview
**Frame**: 375 x 812px, BG White

Invoice Document (padding 24px):
- Orange square logo placeholder (60px)
- "INVOICE" heading (H1)
- Invoice #: INV-0042

Business Details:
- "Your Business Name"
- "123 Business Street, Mumbai, MH 400001"
- "GST: 27XXXXX1234X1ZX"

Bill To:
- "Acme Corporation"
- "456 Customer Road, Delhi, DL 110001"

Invoice Details:
- Invoice Date: Dec 15, 2025
- Due Date: Dec 30, 2025
- Invoice #: INV-0042

Line Items Table:
| Item | Qty | Rate | Amount |
| Web Design Services | 1 | ₹30,000 | ₹30,000 |
| Hosting (Annual) | 1 | ₹8,000 | ₹8,000 |
| SSL Certificate | 1 | ₹135.59 | ₹135.59 |

Totals (right-aligned):
- Subtotal: ₹38,135.59
- CGST (9%): ₹3,432.20
- SGST (9%): ₹3,432.20
- **Total: ₹45,000.00** (large, bold)

Bottom Actions (sticky):
- "Download PDF" (Secondary)
- "Send Invoice" (Primary)

### Screen 5: Send Invoice Modal
**Frame**: 375 x 812px, BG rgba(0,0,0,0.5) overlay

Modal (bottom sheet):
- Top corners: 12px radius
- Background: White
- Padding: 24px

Content:
- "Send Invoice" (H2)
- "Choose how to send INV-0042 to Acme Corp" (Body Default)

Options (gap 12px):
1. WhatsApp card:
   - Icon (green accent)
   - "Send via WhatsApp"
   - "+91 98765 43210"
2. Email card:
   - Icon (blue accent)
   - "Send via Email"
   - "contact@acmecorp.com"
3. SMS card:
   - Icon (charcoal)
   - "Send via SMS"
   - "+91 98765 43210"
4. Copy Link:
   - Icon + "Copy magic link"

Actions:
- "Cancel" (Ghost)

### Screen 6: Customer Magic Link View
**Frame**: 375 x 812px, BG Cream

Header:
- "Invoq" logo (centered)
- "Invoice from Your Business Name" (H3, centered)

Invoice Card (white, elevated shadow):
- All invoice details (same as Screen 4)
- Status Badge: "Sent"

Action Section:
- "Download PDF" button (Secondary, full width)
- "Pay Now" button (Primary, large, full width)
- "Contact Seller" link (Body Small, centered, Orange 500)

Footer (centered, bottom):
- "Powered by Invoq" (Body Small, Charcoal 300)

---

## PAGE 4: MOBILE DASHBOARD FLOW

Create a complete user flow showing screen-by-screen journey with connecting arrows:

### Flow Sequence:

**1. Onboarding / Login Screen**
- "Invoq" logo
- Login form (Email, Password inputs)
- "Sign In" button (Primary)
- "Don't have account? Sign up" link
Frame: 375 x 812px

↓ (Flow arrow: "Successful login")

**2. Dashboard Home (with data)**
- Same as Screen 2 from Page 3
- Show populated data
Frame: 375 x 812px

↓ (Flow arrow: "Tap New Invoice FAB" - highlight FAB with pulse)

**3. Invoice Builder - Step 1: Details**
- Header: "New Invoice" with back button
- Step indicator: Details (active) → Items → Review
- Form fields:
  - Customer: "Select customer" dropdown
  - Invoice Date: Date picker (today's date)
  - Due Date: Date picker (14 days from today)
  - Invoice Number: "INV-0043" (auto-generated, read-only)
  - Notes: Textarea "Add notes..."
- "Continue" button (Primary)
Frame: 375 x 812px

↓ (Flow arrow: "Tap Continue")

**4. Invoice Builder - Step 2: Add Line Items**
- Header: "New Invoice" with back button
- Step indicator: Details → Items (active) → Review
- "LINE ITEMS" heading
- Item entry form (3 items shown):
  1. Description: "Website Development"
     Qty: 1 | Rate: ₹50,000 | Amount: ₹50,000
  2. Description: "Logo Design"
     Qty: 2 | Rate: ₹8,000 | Amount: ₹16,000
  3. Description: "Hosting Setup"
     Qty: 1 | Rate: ₹2,500 | Amount: ₹2,500
- "+ Add Item" button (Ghost)
- Subtotal shown at bottom: ₹68,500
- "Back" (Ghost) | "Continue" (Primary) buttons
Frame: 375 x 812px

↓ (Flow arrow: "Tap Continue")

**5. Invoice Builder - Step 3: Review Invoice**
- Header: "New Invoice" with back button
- Step indicator: Details → Items → Review (active)
- Full invoice preview:
  - Customer: Acme Corporation
  - Line items (3 items from step 2)
  - GST Calculation:
    - Subtotal: ₹68,500
    - CGST (9%): ₹6,165
    - SGST (9%): ₹6,165
    - **Total: ₹80,830**
- "Edit" link for each section
- "Save Draft" (Secondary) | "Send Invoice" (Primary) buttons
Frame: 375 x 812px

↓ (Flow arrow: "Tap Send Invoice")

**6. Send Invoice Screen**
- Bottom sheet modal (same as Screen 5 from Page 3)
- "Send Invoice #INV-0043"
- Options: WhatsApp (selected with checkmark), Email, SMS, Copy Link
- "Send" button (Primary)
Frame: 375 x 812px with modal overlay

↓ (Flow arrow: "Tap Send (WhatsApp selected)")

**7. Success Confirmation**
- Center of screen:
  - Large checkmark icon (Green 500, animated)
  - "Invoice Sent!" (H1, Charcoal 900)
  - "INV-0043 sent to Acme Corp via WhatsApp" (Body Default, Charcoal 600)
  - Timestamp: "Just now"
- "View Invoice" (Primary)
- "Back to Dashboard" (Ghost)
Frame: 375 x 812px, BG White

↓ (Flow arrow: "Auto-navigate after 2 seconds OR tap Back to Dashboard")

**8. Dashboard with New Invoice**
- Same as Screen 2, but now showing:
  - Updated metrics (Total increased)
  - Recent invoices list shows new "INV-0043" at top
  - Status badge: "Sent"
  - Highlight/pulse effect on the new invoice card
Frame: 375 x 812px

### Flow Annotations:
- Use dashed arrows for flow connections
- Add small notes on arrows describing the action
- Highlight interactive elements (buttons, FAB) during transitions
- Show state changes (e.g., metrics updating, new invoice appearing)

---

## PAGE 5: DESKTOP DASHBOARD (1440px)

**Frame**: 1440 x 900px, BG Cream

### Layout Structure:

**Left Sidebar (fixed):**
- Width: 240px
- Height: 100% (900px)
- Background: White
- Border right: 1px rgba(28, 26, 23, 0.12)

**Sidebar Content:**
- Top section (padding 24px):
  - Invoq logo (orange, 32px)
  - Business name "Your Business" (14px Semi)

- Navigation section (padding 24px 0px):
  - Dashboard (active - Orange 100 bg, Orange 500 text)
  - Invoices
  - Quotations
  - Customers
  - Products
  - Settings

- Bottom section (padding 24px):
  - User avatar (40px circle)
  - User name "Priya Sharma"
  - "Upgrade to Pro" link (Orange 500)

**Main Content Area:**
- Width: 1200px (1440 - 240)
- Padding: 40px

**Header Section:**
- "Dashboard" (H1, Charcoal 900)
- Date: "Monday, December 15, 2025" (Body Default, Charcoal 600)
- "New Invoice" button (Primary, right-aligned)

**KPI Cards Row:**
4 Metric Cards in horizontal row (gap 24px):

1. **Total Revenue**
   - Icon: Trending up (orange)
   - Value: ₹2,45,000
   - Trend: ↑ 12% from last month

2. **Invoices Sent**
   - Icon: File text (blue)
   - Value: 48
   - Trend: ↑ 8 this week

3. **Paid This Month**
   - Icon: Check circle (green)
   - Value: ₹2,00,000
   - Trend: ↑ 15% from last month

4. **Overdue**
   - Icon: Alert circle (red)
   - Value: ₹15,000
   - Trend: 3 invoices

**Content Section (two columns, gap 24px):**

**Left Column (60% width, ~720px):**
White card, padding 24px, radius 8px

**Invoices Table Header:**
- "Recent Invoices" (H3)
- "View All" link (right, Orange 500)

**Filters Bar:**
- Search input (left, "Search invoices...")
- Status dropdown filter
- Date range picker
- "Export" button (Secondary)

**Table:**
Headers (Label Bold, Charcoal 600):
| Invoice # | Customer | Date | Due Date | Amount | Status | Actions |

Data rows (8 rows, zebra striping optional):

1. INV-0043 | Acme Corp | Dec 15 | Dec 30 | ₹80,830 | Sent (blue badge) | View • Send • Download
2. INV-0042 | Tech Solutions | Dec 14 | Dec 29 | ₹45,000 | Paid (green badge) | View • Download
3. INV-0041 | Design Studio | Dec 12 | Dec 27 | ₹1,25,000 | Viewed (gold badge) | View • Send • Download
4. INV-0040 | Marketing Co | Dec 10 | Dec 15 | ₹35,000 | Overdue (red badge) | View • Send • Download
5. INV-0039 | Startup Inc | Dec 8 | Dec 23 | ₹95,500 | Paid (green badge) | View • Download
6. INV-0038 | Consulting Ltd | Dec 5 | Dec 20 | ₹67,200 | Sent (blue badge) | View • Send • Download
7. INV-0037 | Web Agency | Dec 3 | Dec 18 | ₹52,800 | Paid (green badge) | View • Download
8. INV-0036 | Software Co | Dec 1 | Dec 16 | ₹1,15,000 | Viewed (gold badge) | View • Send • Download

Row hover: Orange 100 background (subtle)

**Pagination (bottom):**
- "Showing 1-8 of 43" (Body Small, left)
- Page numbers: « 1 2 3 ... 6 » (right)

**Right Column (40% width, ~456px):**

**Card 1: Payment Status**
White card, padding 24px, radius 8px, margin-bottom 24px

- "Payment Status" (H3)
- Donut chart (center):
  - Paid: 65% (Green 500)
  - Pending: 20% (Orange 500)
  - Overdue: 10% (Red 500)
  - Draft: 5% (Charcoal 300)
- Legend below chart with percentages

**Card 2: Top Customers**
White card, padding 24px, radius 8px

- "Top Customers" (H3)
- List (5 customers):

1. Acme Corp
   - Total: ₹3,45,000
   - 12 invoices
   - Progress bar (green)

2. Tech Solutions
   - Total: ₹2,80,000
   - 9 invoices
   - Progress bar (green)

3. Design Studio
   - Total: ₹2,15,000
   - 7 invoices
   - Progress bar (orange)

4. Marketing Co
   - Total: ₹1,95,000
   - 6 invoices
   - Progress bar (orange)

5. Startup Inc
   - Total: ₹1,65,000
   - 5 invoices
   - Progress bar (blue)

---

## Design System Guidelines

### Visual Style:
- Bold, confident typography
- Generous spacing (minimum 16px padding, 24px for cards)
- Cream backgrounds throughout
- White cards with subtle borders (not heavy shadows)
- Orange used sparingly for CTAs and brand moments
- High contrast text (Charcoal 900 on Cream = 4.5:1+)

### Component Patterns:
- All buttons: consistent sizing across variants
- All cards: 8px radius
- All inputs: 4px radius
- All pills/badges: 20px radius (fully rounded)
- Icons: 20px default, 24px for primary actions
- Borders: 1px default, 2px for focus states

### Indian Context:
- Rupee symbol (₹) in all currency displays
- Indian number format: 1,23,456.78 (not 123,456.78)
- GST breakdown: CGST + SGST (typically 9% + 9% = 18% total)
- WhatsApp as primary sharing method
- Mobile-first approach

### Accessibility:
- Minimum 4.5:1 contrast ratio
- All interactive elements keyboard accessible
- Focus indicators (2px orange ring) on all inputs/buttons
- Status communicated with both color AND text/icons
- Form labels always visible (not placeholder-only)

---

## File Organization

The Figma file should have exactly 5 pages in this order:
1. FOUNDATIONS
2. COMPONENT LIBRARY
3. MOBILE SCREENS
4. MOBILE DASHBOARD FLOW
5. DESKTOP DASHBOARD

All components should be properly named and organized in the left sidebar. Use auto-layout for all components. Create component variants where specified. Use consistent naming conventions throughout.

---

**End of Specification**
