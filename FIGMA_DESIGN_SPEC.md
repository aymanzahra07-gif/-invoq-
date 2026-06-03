# Invoq Figma Design System - Complete Specification

## FILE STRUCTURE

### Page 1: FOUNDATIONS
Design tokens and style system

### Page 2: COMPONENTS
Component library with all variants

### Page 3: MOBILE SCREENS
6 key mobile screens at 375px width

### Page 4: DESKTOP
Dashboard layout at 1440px width

---

## PAGE 1: FOUNDATIONS

### COLOR STYLES

Create the following color styles:

**Primary Colors**
- `Orange/500` - #E8621A (Primary CTA, brand)
- `Orange/400` - #F07540 (Hover states)
- `Orange/100` - #FDF0E8 (Light backgrounds, subtle highlights)

**Neutrals**
- `Cream/Base` - #FAF6F0 (Page backgrounds)
- `Charcoal/900` - #1C1A17 (Primary text, headings)
- `Charcoal/600` - #4A4641 (Secondary text, labels)
- `Charcoal/300` - #9C9890 (Placeholder text, disabled)

**Accents**
- `Gold/400` - #C9A84C (Premium features, "viewed" status)
- `Green/500` - #1E9E6B (Success, "paid" status)
- `Red/500` - #D94040 (Error, "overdue" status)
- `Blue/500` - #2563EB (Info, "sent" status)

**Utility**
- `White` - #FFFFFF (Cards, inputs)

**Border & Shadow Colors**
- `Border/Default` - rgba(28, 26, 23, 0.12)
- `Shadow/Charcoal` - rgba(28, 26, 23, 0.08)

### TYPOGRAPHY STYLES

Create the following text styles (use system fonts: Inter, SF Pro, Segoe UI, or Roboto):

**Display**
- `Display/Hero`
  - Size: 48px
  - Weight: Bold (700)
  - Line Height: 52.8px (1.1)
  - Letter Spacing: -0.96px (-2%)

**Headings**
- `Heading/H1`
  - Size: 32px
  - Weight: Semibold (600)
  - Line Height: 41.6px (1.3)
  - Letter Spacing: -0.32px (-1%)

- `Heading/H2`
  - Size: 24px
  - Weight: Semibold (600)
  - Line Height: 31.2px (1.3)
  - Letter Spacing: -0.24px (-1%)

- `Heading/H3`
  - Size: 18px
  - Weight: Medium (500)
  - Line Height: 25.2px (1.4)

**Body**
- `Body/Large`
  - Size: 16px
  - Weight: Regular (400)
  - Line Height: 25.6px (1.6)

- `Body/Default`
  - Size: 14px
  - Weight: Regular (400)
  - Line Height: 21px (1.5)

- `Body/Small`
  - Size: 12px
  - Weight: Regular (400)
  - Line Height: 18px (1.5)

**Special**
- `Label/Bold`
  - Size: 12px
  - Weight: Semibold (600)
  - Line Height: 18px (1.5)
  - Letter Spacing: 0.72px (6%)
  - Text Transform: UPPERCASE

- `Mono/Amount`
  - Size: 16px
  - Weight: Regular (400)
  - Line Height: 25.6px (1.6)
  - Font Feature: Tabular numbers (use monospace or enable tnum feature)

### SPACING SCALE

Create a visual spacing scale showing:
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

### BORDER RADIUS TOKENS

- **4px** - Input fields
- **8px** - Cards (default)
- **12px** - Modals, large containers
- **20px** - Pills, badges, fully rounded

### SHADOW STYLES

Create the following effect styles:

- `Shadow/Subtle SM`
  - Type: Drop Shadow
  - X: 0, Y: 1px, Blur: 2px
  - Color: rgba(28, 26, 23, 0.05)

- `Shadow/Subtle MD`
  - Type: Drop Shadow (layer 1)
  - X: 0, Y: 4px, Blur: 6px, Spread: -1px
  - Color: rgba(28, 26, 23, 0.08)
  - Type: Drop Shadow (layer 2)
  - X: 0, Y: 2px, Blur: 4px, Spread: -2px
  - Color: rgba(28, 26, 23, 0.04)

- `Shadow/Elevated Card`
  - Type: Drop Shadow (layer 1)
  - X: 0, Y: 10px, Blur: 15px, Spread: -3px
  - Color: rgba(28, 26, 23, 0.1)
  - Type: Drop Shadow (layer 2)
  - X: 0, Y: 4px, Blur: 6px, Spread: -4px
  - Color: rgba(28, 26, 23, 0.05)

---

## PAGE 2: COMPONENTS

### 1. BUTTON COMPONENT (Auto-layout)

Create component with variants:

**Variant Properties:**
- `Variant`: Primary, Secondary, Ghost, Destructive
- `Size`: Small, Medium, Large, Icon
- `State`: Default, Hover, Active, Disabled, Loading

**Base Structure (Medium/Primary/Default):**
- Width: Hug contents
- Height: 40px
- Padding: 0px 16px
- Gap: 8px
- Background: Orange/500
- Corner Radius: 8px
- Text: "Button Text" (14px, Medium weight)
- Text Color: White
- Shadow: Subtle SM

**Variant Specifications:**

*Primary:*
- Default: BG Orange/500, Text White, Shadow Subtle SM
- Hover: BG Orange/400
- Disabled: Opacity 50%
- Loading: Show spinner icon

*Secondary:*
- Default: BG Cream/Base, Border 2px Orange/500, Text Charcoal/900
- Hover: BG Orange/100

*Ghost:*
- Default: BG Transparent, Text Orange/500
- Hover: BG Orange/100

*Destructive:*
- Default: BG Red/500, Text White, Shadow Subtle SM
- Hover: BG #C23838

*Size Variations:*
- Small: Height 32px, Padding 0px 12px, Text 12px
- Medium: Height 40px, Padding 0px 16px, Text 14px
- Large: Height 48px, Padding 0px 24px, Text 16px
- Icon: 40x40px square, Padding 0, just icon

### 2. INPUT COMPONENT (Auto-layout)

Create component with variants:

**Variant Properties:**
- `Type`: Text, Amount
- `State`: Default, Focus, Error, Success, Disabled
- `Has Label`: True, False
- `Has Helper`: True, False

**Base Structure (Text/Default/Label+Helper):**
- Container: Width 320px, Hug height
- Auto-layout vertical, Gap 6px

*Label (if shown):*
- Text: "Label" (12px, Semibold, Charcoal/900)

*Input Field:*
- Height: 40px
- Padding: 8px 12px
- Border: 1px solid rgba(28, 26, 23, 0.12)
- Corner Radius: 4px
- Background: White
- Placeholder: "Enter text" (14px, Charcoal/300)

*Helper Text (if shown):*
- Text: "Helper text" (12px, Charcoal/600)

**State Variations:**

*Focus:*
- Border: 2px solid Orange/500
- Add 2px orange glow effect

*Error:*
- Border: 2px solid Red/500
- Helper text color: Red/500
- Helper text: "Error message"

*Success:*
- Border: 2px solid Green/500

*Disabled:*
- Opacity: 50%

**Amount Input Variant:**
- Add "₹" prefix inside input (left side)
- Text alignment: Right
- Use Mono/Amount text style

### 3. STATUS BADGE COMPONENT

Create component with variants:

**Variant Property:**
- `Status`: Draft, Sent, Viewed, Paid, Overdue, Cancelled

**Base Structure:**
- Auto-layout horizontal
- Padding: 4px 10px
- Corner Radius: 20px (pill)
- Text: "STATUS" (Label/Bold style)

**Status Specifications:**

- **Draft**: BG #F5F5F5, Text Charcoal/600
- **Sent**: BG #EFF6FF, Text Blue/500
- **Viewed**: BG #FEFCE8, Text Gold/400
- **Paid**: BG #F0FDF4, Text Green/500
- **Overdue**: BG #FEF2F2, Text Red/500
- **Cancelled**: BG #F5F5F5, Text Charcoal/600

### 4. INVOICE CARD COMPONENT

Create component with variants:

**Variant Property:**
- `View`: List, Grid

**List View Structure:**
- Width: 800px, Height: Hug
- Padding: 16px
- Background: White
- Border: 1px Border/Default
- Corner Radius: 8px
- Auto-layout horizontal, Gap 16px, Space between

*Left Section:*
- Invoice Number: "INV-0042" (16px, Semibold, Charcoal/900)
- Customer: "Acme Corporation" (14px, Charcoal/600)
- Date: "Dec 15, 2025" (12px, Charcoal/300)

*Center Section:*
- Status Badge component

*Right Section:*
- Amount: "₹45,000" (18px, Semibold, Mono/Amount)
- Actions: View, Download, Send icons (20px)

**Grid View Structure:**
- Width: 280px, Height: Hug
- Padding: 16px
- Auto-layout vertical, Gap 12px
- Same content arranged vertically

### 5. METRIC CARD COMPONENT

Create component with variants:

**Variant Properties:**
- `Has Icon`: True, False
- `Has Trend`: True, False

**Base Structure:**
- Width: 280px, Height: Hug
- Padding: 16px
- Background: White
- Border: 1px Border/Default
- Corner Radius: 8px

*Header Row (horizontal, space between):*
- Left: Title text "Total Revenue" (14px, Charcoal/600)
- Right (if Has Icon): 
  - Container: 36x36px, BG Orange/100, Radius 8px
  - Icon: 20px, Orange/500

*Value:*
- Text: "₹2,45,000" (24px, Semibold, Mono/Amount, Charcoal/900)

*Trend (if Has Trend):*
- Text: "↑ 12% from last month" (12px, Green/500 or Red/500)

### 6. FLOATING ACTION BUTTON (FAB)

Create component:

**Structure:**
- Width/Height: 56px (circle)
- Background: Orange/500
- Shadow: Elevated Card
- Icon: Plus (24px, White, center aligned)

**States:**
- Default: Orange/500
- Hover: Orange/400, slightly larger shadow
- Active: Orange/500, scale 0.95

### 7. BOTTOM TAB BAR (Mobile Navigation)

Create component:

**Structure:**
- Width: 375px, Height: 64px
- Background: White
- Border Top: 1px Border/Default
- Auto-layout horizontal, 4 equal items

*Tab Item (component):*
- Width: Fill container
- Padding: 8px
- Auto-layout vertical, Gap 4px, center aligned
- Icon: 24px
- Label: 10px

**States:**
- Active: Icon & Text Orange/500
- Inactive: Icon & Text Charcoal/600

**Tabs:**
1. Home (home icon)
2. Bills (file-text icon)
3. Customers (users icon)
4. Profile (user icon)

### 8. SIDEBAR NAVIGATION (Desktop)

Create component:

**Structure:**
- Width: 240px, Height: 800px
- Background: White
- Border Right: 1px Border/Default
- Padding: 24px 0px

*Nav Item (component):*
- Width: Fill (240px)
- Height: 44px
- Padding: 0px 24px
- Auto-layout horizontal, Gap 12px
- Icon: 20px
- Text: 14px, Medium

**States:**
- Active: BG Orange/100, Text & Icon Orange/500
- Inactive: BG Transparent, Text & Icon Charcoal/600
- Hover: BG rgba(232, 98, 26, 0.05)

**Items:**
1. Dashboard
2. Invoices
3. Customers
4. Products
5. Reports
6. Settings

---

## PAGE 3: MOBILE SCREENS (375px width)

### Screen 1: SPLASH / ONBOARDING

**Frame:** 375 x 812px, BG Cream/Base

*Content (centered):*
- Geometric pattern background (abstract orange shapes, subtle)
- "Invoq" wordmark (Display/Hero, Charcoal/900)
- Tagline: "Send bills. Get paid. Stay sharp." (Body/Large, Charcoal/600)
- CTA Button: "Get Started" (Primary, Large)

**Spacing:**
- Top padding: 120px
- Content gap: 24px
- Bottom padding: 80px

### Screen 2: HOME DASHBOARD

**Frame:** 375 x 812px, BG Cream/Base

*Header (padding 20px):*
- Greeting: "Good morning, Priya" (H2, Charcoal/900)
- Date: "Monday, Dec 15" (Body/Small, Charcoal/600)

*Metric Cards (padding 20px, gap 16px):*
- 3 Metric Cards in vertical stack:
  1. "Total Revenue" - ₹2,45,000 - ↑ 12%
  2. "Pending" - ₹45,000
  3. "Paid This Month" - ₹2,00,000

*Quick Actions Section:*
- Heading: "QUICK ACTIONS" (Label/Bold, Charcoal/600)
- 2x2 grid of action buttons:
  - "New Invoice" (orange icon)
  - "Add Customer" (blue icon)
  - "View Reports" (green icon)
  - "Settings" (gray icon)

*Recent Invoices:*
- Heading: "RECENT INVOICES" (Label/Bold)
- 3 Invoice Cards (Grid view, stacked)

*FAB:*
- Position: Bottom-right, 20px from edges
- Plus icon

*Bottom Tab Bar:*
- Fixed at bottom
- Home tab active (orange)

### Screen 3: INVOICE BUILDER

**Frame:** 375 x 812px, BG Cream/Base

*Header:*
- Back button + "New Invoice" title (H3)

*Step Indicator:*
- 4 steps: Details (active), Items, Notes, Review
- Progress: 1/4

*Form (padding 20px, gap 16px):*
- Input: "Customer" (dropdown)
- Input: "Invoice Date" (date picker)
- Input: "Due Date" (date picker)
- Input: "Invoice Number" (pre-filled: INV-0043)

*Line Items Section:*
- "LINE ITEMS" heading
- Item rows (auto-layout):
  - Description input
  - Quantity input
  - Rate input (₹ prefix)
  - Amount display (calculated)
- "+ Add Item" button (Ghost)

*Bottom Actions:*
- "Save Draft" (Secondary)
- "Continue" (Primary)

### Screen 4: BILL PREVIEW

**Frame:** 375 x 812px, BG White

*Invoice Document (padding 24px):*
- Logo placeholder (square, 60px, orange)
- "INVOICE" heading (H1)
- Invoice #: INV-0042

*Business Details:*
- Your Business Name
- Address, GST Number

*Bill To:*
- Customer Name
- Customer Address

*Invoice Details Table:*
- Date, Due Date, Invoice #

*Line Items Table:*
- Item | Qty | Rate | Amount
- 3-4 sample items

*Totals Section:*
- Subtotal: ₹38,135.59
- CGST (9%): ₹3,432.20
- SGST (9%): ₹3,432.20
- Total: ₹45,000 (large, bold)

*Bottom Actions (sticky):*
- "Download PDF" (Secondary)
- "Send Invoice" (Primary, orange)

### Screen 5: SEND CONFIRMATION MODAL

**Frame:** 375 x 812px, BG rgba(0,0,0,0.5)

*Modal (bottom sheet):*
- Corner Radius: 12px top corners
- Background: White
- Padding: 24px

*Content:*
- Title: "Send Invoice" (H2)
- Description: "Choose how to send INV-0042 to Acme Corp" (Body/Default)

*Options (vertical stack, gap 12px):*
- WhatsApp option (icon + "Send via WhatsApp" + customer phone)
- Email option (icon + "Send via Email" + customer email)
- SMS option (icon + "Send via SMS" + customer phone)
- Copy Link (icon + "Copy magic link")

*Actions:*
- "Cancel" (Ghost)

### Screen 6: CUSTOMER MAGIC LINK VIEW

**Frame:** 375 x 812px, BG Cream/Base

*Header:*
- "Invoq" logo
- "Invoice from Your Business Name"

*Invoice Preview Card (white, elevated):*
- All invoice details (similar to Screen 4)
- Status Badge: "Sent"

*Action Section:*
- "Download PDF" button
- "Pay Now" button (Primary, large)
- "Contact Seller" link

*Footer:*
- "Powered by Invoq" (small, Charcoal/300)

---

## PAGE 4: DESKTOP DASHBOARD (1440px width)

**Frame:** 1440 x 900px, BG Cream/Base

### Layout Structure:

*Left Sidebar (fixed):*
- Width: 240px
- Height: 100%
- Background: White
- Border Right: 1px

*Top Bar:*
- Logo + Business Name
- Sidebar Navigation (6 items, Dashboard active)

*Main Content Area:*
- Width: 1200px (1440 - 240)
- Padding: 40px

### Content:

*Header Section:*
- "Dashboard" (H1, Charcoal/900)
- Date range picker (right aligned)

*KPI Cards Row:*
- 4 Metric Cards in horizontal row (gap 24px):
  1. Total Revenue (with trending up icon)
  2. Invoices Sent (with file icon)
  3. Pending Amount (with clock icon)
  4. Paid This Month (with check icon)

*Charts Section (gap 24px):*
- Revenue Chart Card:
  - Width: 60% 
  - Height: 320px
  - Title: "Revenue Overview"
  - Bar chart placeholder (orange bars)
  
- Status Breakdown Card:
  - Width: 40%
  - Height: 320px
  - Title: "Invoice Status"
  - Donut chart placeholder
  - Legend with status badges

*Invoices Table Section:*
- Card container (white, padding 24px)
- Header: "Recent Invoices" + "View All" link
- Table:
  - Headers: Invoice #, Customer, Date, Due Date, Amount, Status, Actions
  - 6-8 rows of invoice data
  - Zebra striping (subtle)
  - Row hover: Orange/100 background
- Pagination controls at bottom

### Interactive Elements:

*Filters Bar (above table):*
- Search input (left)
- Status filter dropdown
- Date range filter
- "Export" button (Secondary)

*Quick Actions (floating):*
- FAB in bottom-right: "New Invoice"

---

## DESIGN NOTES

### Visual Style Guidelines:

1. **Typography:**
   - Use bold, confident headings
   - Generous line-height for readability
   - Uppercase labels for section headers
   - Tabular numbers for all amounts

2. **Color Usage:**
   - Orange sparingly for CTAs and brand moments
   - Cream backgrounds throughout
   - High contrast text (Charcoal 900 on Cream)
   - Status colors only in badges and charts

3. **Spacing:**
   - Generous padding (minimum 16px, 24px for cards)
   - Consistent gaps in auto-layouts
   - Breathing room between sections

4. **Elevation:**
   - Most cards: subtle border, no shadow
   - Elevated cards: subtle shadow on hover
   - Modals and FAB: prominent shadows

5. **Interactions:**
   - Smooth transitions (200ms)
   - Hover states lighten background
   - Focus states: orange ring
   - Active states: slight scale or color shift

6. **Indian Context:**
   - Rupee symbol (₹) throughout
   - GST breakdown in invoices
   - WhatsApp as primary share method
   - Mobile-first design (60% of users)

### Component Patterns:

- All buttons use consistent sizing
- All cards use 8px radius
- All inputs use 4px radius
- All pills/badges use 20px radius
- Icons are 20px by default, 24px for primary actions
- Borders use 1px except focus states (2px)

### Accessibility:

- Minimum 4.5:1 contrast ratio
- All interactive elements keyboard accessible
- Focus indicators on all inputs/buttons
- Status communicated with text + color
- Form labels always visible

---

This spec should create a complete, production-ready design system in Figma that matches the Invoq codebase and design documentation.
