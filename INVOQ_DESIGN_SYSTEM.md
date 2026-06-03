# Invoq Design System Documentation

## Overview
Invoq is a bold, modern invoicing application for Indian businesses. The design system is built with warmth, confidence, and clarity in mind—inspired by products like Stripe and Razorpay.

## Brand Identity
- **Vibe**: Bold, warm, modern, confident
- **Target**: Indian small businesses and freelancers
- **Key Features**: GST support, rupee formatting, WhatsApp/Email integration

---

## 1. FOUNDATIONS

### Color Palette

#### Primary Colors
- **Orange 500** (Primary CTA): `#E8621A`
  - Use for: Primary buttons, key actions, brand moments
  - Hover: `#F07540` (Orange 400)
  - Light tint: `#FDF0E8` (Orange 100) for backgrounds

- **Cream Base**: `#FAF6F0`
  - Use for: Page backgrounds, subtle containers
  
- **Charcoal 900**: `#1C1A17`
  - Use for: Primary text, headings
  
- **Charcoal 600**: `#4A4641`
  - Use for: Secondary text, labels

- **Charcoal 300**: `#9C9890`
  - Use for: Placeholder text, disabled states

#### Accent Colors
- **Gold 400**: `#C9A84C`
  - Use for: Premium features, highlights

#### Status Colors
- **Green 500** (Paid): `#1E9E6B`
- **Red 500** (Overdue): `#D94040`
- **Blue 500** (Sent/Info): `#2563EB`

### Typography

**Font Stack**: System fonts (San Francisco, Segoe UI, Roboto)

#### Display Styles
- **Display/Hero**
  - Size: 48px
  - Weight: 700 (Bold)
  - Line Height: 1.1
  - Letter Spacing: -0.02em
  - Use for: Landing pages, hero sections

#### Heading Styles
- **H1**
  - Size: 32px
  - Weight: 600 (Semi-bold)
  - Line Height: 1.3
  - Letter Spacing: -0.01em

- **H2**
  - Size: 24px
  - Weight: 600 (Semi-bold)
  - Line Height: 1.3
  - Letter Spacing: -0.01em

- **H3**
  - Size: 18px
  - Weight: 500 (Medium)
  - Line Height: 1.4

- **H4**
  - Size: 16px
  - Weight: 500 (Medium)
  - Line Height: 1.5

#### Body Styles
- **Body Large**: 16px, 400 weight, 1.6 line-height
- **Body Default**: 14px, 400 weight, 1.5 line-height
- **Body Small**: 12px, 400 weight, 1.5 line-height

#### Special Styles
- **Label/Bold**: 12px, 600 weight, 0.06em letter-spacing, UPPERCASE
- **Mono/Amount**: Tabular figures for invoice amounts (enables `font-variant-numeric: tabular-nums`)

### Spacing Scale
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

### Border Radius
- **4px**: Input fields
- **8px**: Cards (default)
- **12px**: Modals, larger containers
- **20px**: Pills, badges

### Shadows
- **Subtle SM**: `0 1px 2px 0 rgba(28, 26, 23, 0.05)`
- **Subtle MD**: `0 4px 6px -1px rgba(28, 26, 23, 0.08), 0 2px 4px -2px rgba(28, 26, 23, 0.04)`
- **Elevated Card**: `0 10px 15px -3px rgba(28, 26, 23, 0.1), 0 4px 6px -4px rgba(28, 26, 23, 0.05)`

---

## 2. COMPONENT LIBRARY

### Buttons

#### Variants

**Primary**
- Background: Orange 500
- Text: White
- Hover: Orange 400
- Use for: Main CTAs, primary actions

**Secondary**
- Background: Cream Base
- Text: Charcoal 900
- Border: 2px Orange 500
- Hover: Orange 100 background
- Use for: Secondary actions

**Ghost**
- Background: Transparent
- Text: Orange 500
- Hover: Orange 100 background
- Use for: Tertiary actions, cancel

**Destructive**
- Background: Red 500
- Text: White
- Use for: Delete, destructive actions

#### Sizes
- **Small**: 32px height, 12px padding
- **Medium**: 40px height, 16px padding (default)
- **Large**: 48px height, 24px padding
- **Icon**: 40px × 40px square

#### States
- Default
- Hover (lighter background)
- Active (original background)
- Disabled (50% opacity)
- Loading (spinner icon)

### Form Elements

#### Text Input
- Height: 40px
- Border: 1px solid border color
- Border Radius: 4px
- Padding: 8px 12px
- Font: 14px, 400 weight
- Background: White

**States:**
- Default: Border rgba(28, 26, 23, 0.12)
- Focus: 2px ring Orange 500
- Error: Border Red 500, ring Red 500
- Success: Border Green 500, ring Green 500
- Disabled: 50% opacity

**Features:**
- Optional label (12px, 600 weight)
- Helper text (12px, Charcoal 600)
- Error message (12px, Red 500)
- Prefix support (e.g., "₹" symbol)

#### Amount Input
- Same as Text Input
- Font: Tabular nums variant
- Default prefix: "₹"
- Right-aligned text

### Status Badges

Small pill-shaped indicators for invoice status.

- **Draft**: Gray/Charcoal
- **Sent**: Blue 500
- **Viewed**: Gold 400
- **Paid**: Green 500
- **Overdue**: Red 500
- **Cancelled**: Gray

**Style:**
- Border radius: 20px (pill)
- Padding: 4px 10px
- Font: 12px, 600 weight, uppercase, 0.06em tracking
- Background: Light tint of status color

### Amount Display

Display component for monetary values with GST breakdown.

**Features:**
- Currency symbol (₹)
- Tabular number formatting
- Indian number format (1,23,456.78)
- Optional GST breakdown showing subtotal + GST % + total

**Sizes:**
- Small: 14px
- Medium: 18px (default)
- Large: 24px

### Invoice Card

Card component to display invoice summary.

**Variants:**
- **List View**: Horizontal layout, shows all actions inline
- **Grid View**: Vertical layout, compact, for dashboard grids

**Content:**
- Invoice number (e.g., "INV-0042")
- Customer name
- Amount (formatted with ₹)
- Date
- Status badge
- Quick actions: View, Download, Send

**Style:**
- Background: White
- Border: 1px rgba(28, 26, 23, 0.12)
- Border radius: 8px
- Padding: 16px
- Hover: Elevated shadow

### Metric Card

Dashboard KPI card.

**Content:**
- Title (14px, Charcoal 600)
- Value (large, bold) - can be amount or number
- Optional icon (in Orange 100 background circle)
- Optional trend indicator (↑/↓ with %)

**Style:**
- Background: White
- Border: 1px rgba(28, 26, 23, 0.12)
- Border radius: 8px
- Padding: 16px

### Floating Action Button (FAB)

Large circular button for primary mobile actions.

**Style:**
- Size: 56px diameter
- Background: Orange 500
- Icon: White
- Shadow: Elevated
- Position: Fixed, bottom-right
- Hover: Orange 400
- Active: Scale down slightly

**Icon:**
- Default: Plus icon
- Size: 24px

---

## 3. PATTERNS & LAYOUTS

### Mobile Navigation (Bottom Tab Bar)
- Height: 64px
- 4 tabs: Home, Bills, Customers, Profile
- Active tab: Orange 500 icon + label
- Inactive: Charcoal 600

### Desktop Sidebar
- Width: 240px
- Background: White
- Border right: 1px border
- Active item: Orange 100 background, Orange 500 text

### Cards & Containers
- Use generous padding (16px minimum, 24px for larger cards)
- White backgrounds on cream page
- Subtle borders, not heavy dividers

### Data Tables
- Zebra striping optional
- Row hover: Orange 100 background (subtle)
- Headers: 12px, 600 weight, uppercase, Charcoal 600

---

## 4. ICON SYSTEM

**Library**: Lucide React

**Key Icons:**
- `FileText` - Invoices
- `IndianRupee` - Currency/amounts
- `Send` - Send invoice
- `MessageCircle` - WhatsApp
- `Mail` - Email
- `MessageSquare` - SMS
- `Download` - PDF download
- `Share2` - Share link
- `Clock` - Pending/Draft
- `CheckCircle2` - Paid
- `AlertCircle` - Overdue
- `Building2` - Business/customer
- `User` - Profile
- `Settings` - Settings
- `Plus` - Add new
- `Edit` - Edit
- `Trash2` - Delete
- `Search` - Search
- `Filter` - Filter
- `Eye` - View/Viewed

**Sizing:**
- Small: 16px
- Medium: 20px (default)
- Large: 24px

---

## 5. VOICE & TONE

### Writing Principles
- **Confident, not aggressive**: "Send bills. Get paid. Stay sharp."
- **Clear, not formal**: Use simple language
- **Helpful, not patronizing**: Guide users, don't lecture

### UI Copy Examples
- Button: "Send Invoice" (not "Submit")
- Empty state: "No invoices yet. Create your first one!" (not "You have 0 invoices")
- Success: "Invoice sent to Acme Corp!" (specific, celebratory)

---

## 6. ACCESSIBILITY

- Minimum contrast ratio: 4.5:1 for body text
- All interactive elements: Keyboard accessible
- Focus states: 2px orange ring
- Form labels: Always visible (not placeholder-only)
- Status communicated beyond color (icons + text)

---

## Implementation

This design system is implemented in:
- **Code**: `/src/app/components/invoq/` (React + Tailwind)
- **Styles**: `/src/styles/theme.css` (CSS custom properties)
- **Demo**: `/src/app/App.tsx` (Component showcase)

### Usage

```tsx
import { Button, Input, StatusBadge, InvoiceCard } from './components/invoq';

// Use components
<Button variant="primary">Create Invoice</Button>
<StatusBadge status="paid" />
<InvoiceCard 
  invoiceNumber="INV-0042"
  customerName="Acme Corp"
  amount={45000}
  status="paid"
/>
```

---

**Version**: 1.0  
**Last Updated**: May 25, 2026  
**Maintained by**: Invoq Design Team
