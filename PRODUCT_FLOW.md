# Invoq - Product Flow Documentation

## 🎯 Product Overview

**Invoq** is a modern invoicing application for Indian businesses that makes it easy to create, send, and track invoices with built-in GST support and multiple delivery methods (WhatsApp, Email, SMS).

---

## 🔄 Complete User Flow

### 1. **Dashboard** (Home Screen)
**Location**: `/src/app/components/screens/Dashboard.tsx`

**Features**:
- Welcome greeting with user name
- 4 KPI metric cards:
  - Total Revenue (₹456,780 with +12.5% trend)
  - Invoices Sent (42 with +8% trend)
  - Paid (38 with -3% trend)
  - Overdue (4 invoices)
- Quick Actions panel:
  - 📄 New Invoice (primary action)
  - 👥 Customers
  - 📦 Products
- Recent Invoices list (4 latest invoices)
- Floating Action Button (FAB) for quick invoice creation
- Notification bell with indicator

**User Actions**:
- Click "New Invoice" or FAB → Goes to Invoice Builder
- Click on invoice → View invoice details (future)
- View all invoices → Full invoice list (future)

---

### 2. **Invoice Builder** (Create Invoice)
**Location**: `/src/app/components/screens/InvoiceBuilder.tsx`

**3-Step Process**:

#### **Step 1: Details**
- Customer name (text input)
- Customer email (email input)
- Invoice number (auto-generated: INV-0043)
- Invoice date (date picker)
- Due date (date picker)

#### **Step 2: Line Items**
- Add multiple line items
- Each item has:
  - Description (product/service name)
  - Quantity (number)
  - Rate (₹ amount)
  - Amount (auto-calculated: Qty × Rate)
- Add/Remove line items
- Real-time amount calculation

#### **Step 3: Review**
- Summary of invoice details
- Customer name, invoice number, total items
- Optional notes field for customer

**Progress Indicator**:
- Visual step indicator (1 → 2 → 3)
- Active step highlighted in orange
- Completed steps shown with orange fill

**Navigation**:
- Back button → Previous step or Dashboard
- Next button → Advance to next step
- Final step → "Preview Invoice" button

---

### 3. **Invoice Preview**
**Location**: `/src/app/components/screens/InvoicePreview.tsx`

**Professional Invoice Layout**:
- **Header Section**:
  - Invoq logo and branding
  - Your business details
  - GST registration number
  - Invoice # and dates

- **Bill To Section**:
  - Customer name
  - Customer email
  - Address (future)

- **Line Items Table**:
  - Columns: Description, Qty, Rate, Amount
  - Clean table design with proper formatting
  - Tabular numbers for amounts

- **Totals Section**:
  - Subtotal (sum of all line items)
  - GST @ 18% (auto-calculated)
  - **Total** (bold, large, orange color)
  - All amounts in Indian Rupee (₹) format: 1,23,456.78

- **Footer**:
  - Optional customer notes
  - "Thank you for your business!"
  - "Powered by Invoq" branding

**Status Badge**: "DRAFT" shown in header

**Actions**:
- ← Edit Invoice → Back to builder
- 💾 Download PDF → Export invoice (future)
- ✉️ Send Invoice → Go to send options

---

### 4. **Send Invoice**
**Location**: `/src/app/components/screens/SendInvoice.tsx`

**Customer Summary**:
- Shows who invoice is being sent to
- Customer name and email displayed

**Delivery Method Selection** (3 options):

1. **💬 WhatsApp** (Green theme)
   - Send invoice link via WhatsApp message
   - Instant delivery
   - High open rates

2. **📧 Email** (Blue theme)
   - Send invoice as PDF attachment
   - To customer's email address
   - Professional delivery

3. **💬 SMS** (Gray theme)
   - Send invoice link via text message
   - SMS-based delivery

**Additional Option**:
- 🔗 Copy Link → Share invoice URL directly
  - Format: `invoq.app/i/inv-0043`

**Visual Feedback**:
- Selected method highlighted with colored border
- Checkmark icon on selected option
- Hover states on all options

**Send Process**:
1. User selects delivery method
2. Clicks "Send Invoice" button
3. Loading state (1.5 seconds)
4. Success screen (2 seconds)
5. Auto-redirect to Dashboard

**Success State**:
- ✓ Green checkmark icon
- "Invoice Sent!" confirmation
- Shows invoice number and customer name
- Displays delivery method used

---

## 🎨 Design System Features

### Color Palette
- **Orange** (#E8621A) - Primary actions, branding
- **Cream** (#FAF6F0) - Page backgrounds
- **Charcoal** (#1C1A17) - Text, borders
- **Green** (#1E9E6B) - Success, paid status
- **Red** (#D94040) - Errors, overdue status
- **Blue** (#2563EB) - Info, sent status

### Typography
- Display Hero (48px) - Branding
- Headings (32px, 24px, 18px) - Section titles
- Body (16px, 14px, 12px) - Content
- Mono Amount - Tabular numbers for currency

### Components Used
1. **Button** - Primary, Secondary, Ghost variants
2. **Input** - With label, error states, ₹ prefix
3. **StatusBadge** - Draft, Sent, Viewed, Paid, Overdue, Cancelled
4. **InvoiceCard** - List and Grid views
5. **MetricCard** - Dashboard KPIs with trends
6. **FloatingActionButton** - Quick create action

---

## 💰 Indian Business Features

### GST Support
- Automatic 18% GST calculation
- Separate line items for:
  - Subtotal
  - GST amount
  - Total amount
- GST registration number display

### Currency Formatting
- Indian Rupee symbol (₹)
- Indian number format: 1,23,456.78
- Tabular numbers for alignment
- 2 decimal precision

### Multiple Delivery Methods
- WhatsApp integration (most popular in India)
- Email with PDF
- SMS delivery
- Shareable links

---

## 📱 User Experience

### Flow Efficiency
- **3 steps** to create complete invoice
- **4 clicks** from dashboard to sent
- **Auto-calculations** for amounts and GST
- **Real-time validation** on forms
- **Clear progress indicators** throughout

### Visual Feedback
- Loading states on all actions
- Success confirmations
- Error states for invalid inputs
- Hover effects on interactive elements
- Smooth transitions between screens

### Accessibility
- Clear labels on all inputs
- Focus states (orange ring)
- High contrast ratios (4.5:1+)
- Keyboard navigation support
- Screen reader friendly

---

## 🚀 Application State

### Current Implementation
The app uses React state management with:
- `currentScreen` - Tracks which screen to display
- `invoiceData` - Stores invoice being created
- Screen transitions handled by state changes

### Navigation Flow
```
Dashboard
   ↓ Create Invoice
Invoice Builder (Step 1)
   ↓ Next
Invoice Builder (Step 2)
   ↓ Next
Invoice Builder (Step 3)
   ↓ Preview
Invoice Preview
   ↓ Send
Send Invoice
   ↓ Send
Success Screen
   ↓ Auto
Dashboard (updated)
```

### Data Flow
```typescript
InvoiceData {
  customerName: string
  customerEmail: string
  invoiceNumber: string
  invoiceDate: string
  dueDate: string
  lineItems: LineItem[] {
    id: string
    description: string
    quantity: number
    rate: number
    amount: number (calculated)
  }
  notes: string
}
```

---

## 📂 File Structure

```
/src/app/
├── App.tsx                     # Main app with screen routing
├── components/
│   ├── invoq/                  # Design system components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── AmountDisplay.tsx
│   │   ├── InvoiceCard.tsx
│   │   ├── MetricCard.tsx
│   │   ├── FloatingActionButton.tsx
│   │   └── index.ts
│   └── screens/                # Application screens
│       ├── Dashboard.tsx       # Home/Dashboard
│       ├── InvoiceBuilder.tsx  # 3-step invoice creation
│       ├── InvoicePreview.tsx  # Invoice preview & review
│       ├── SendInvoice.tsx     # Send options & success
│       └── index.ts
└── /src/styles/
    └── theme.css               # Design tokens & variables
```

---

## ✨ Key Highlights

1. **Complete Invoice Creation Flow** - From dashboard to sent in 3 easy steps
2. **Professional Invoice Design** - Clean, branded invoice layout with GST
3. **Multiple Send Options** - WhatsApp, Email, SMS delivery
4. **Real-time Calculations** - Auto-calculate line items and GST
5. **Indian Business Focus** - ₹ currency, GST support, WhatsApp integration
6. **Beautiful UI** - Modern design with warm orange and cream color scheme
7. **Smooth UX** - Clear progress, loading states, success confirmations

---

## 🎯 Future Enhancements

- Invoice list view (all invoices)
- Invoice detail view (single invoice)
- Customer management
- Product catalog
- Payment tracking
- Reports & analytics
- Multi-currency support
- Custom branding/logo upload
- Recurring invoices
- Payment reminders
- Invoice templates

---

**Version**: 1.0  
**Created**: May 25, 2026  
**Product**: Invoq Invoicing Application
