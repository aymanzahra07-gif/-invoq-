# Settings Page - Invoq

## 🎯 Overview

Comprehensive Settings page for managing user profile, business details, notifications, and security preferences.

---

## ✅ What Changed

### 1. **Removed Quick Actions Section**
- Deleted the entire Quick Actions panel from Dashboard
- Removed 6 action buttons (New Invoice, Customers, Products, Payments, Reports, Settings)
- More streamlined dashboard focusing on metrics and data visualization
- Settings now accessible from header navigation

### 2. **Added Settings Button to Header**
- Settings gear icon added to Dashboard header
- Positioned next to the notification bell
- Click to navigate to Settings page
- Consistent with modern app design patterns

### 3. **Created Comprehensive Settings Page**
Location: `/src/app/components/screens/Settings.tsx`

---

## 📋 Settings Page Structure

### **4 Tabs with Sidebar Navigation**

#### 1️⃣ **Profile Tab**
Manage personal information and account details.

**Features:**
- **Profile Picture Upload**
  - Avatar with initials (RK)
  - Upload button for photo
  - Supports JPG, PNG, GIF (max 2MB)

- **Editable Fields:**
  - Full Name (default: "Raj Kumar")
  - Email Address (raj@invoq.com)
  - Phone Number (+91 98765 43210)
  - Role (Business Owner)

- **Layout:** 2-column grid on desktop, single column on mobile

---

#### 2️⃣ **Business Details Tab**
Information that appears on all invoices.

**Features:**
- **Business Information:**
  - Business Name
  - GST Number (with helper text)
  - Full Address (Street, City, State, PIN, Country)

- **Business Logo Upload:**
  - Placeholder box for logo
  - Upload button
  - Appears on all invoices
  - Recommended: PNG or SVG format

- **Layout:** 2-column grid with full-width business name field

---

#### 3️⃣ **Notifications Tab**
Control notification preferences across channels.

**Toggle Switches for:**

✅ **Email Notifications:**
- Invoice Sent - Get notified when invoice is sent
- Payment Received - Alert when payment comes in
- Invoice Overdue - Reminder for overdue invoices

✅ **Mobile Notifications:**
- WhatsApp Reminders - Send payment reminders via WhatsApp
- SMS Alerts - Critical alerts via text message

**Design:**
- Custom toggle switches with orange accent
- Clear descriptions for each notification type
- Instant toggle with visual feedback

---

#### 4️⃣ **Security Tab**
Password management and account security.

**Features:**
- **Change Password:**
  - Current Password field
  - New Password field
  - Confirm New Password field

- **Two-Factor Authentication (2FA):**
  - Description of extra security layer
  - "Enable 2FA" button
  - Future: QR code setup, backup codes

---

## 🎨 Design Features

### **Sidebar Navigation**
- 4 tab buttons with icons
- Active tab: Orange background (#FDF0E8) with orange text
- Inactive tabs: Gray text with hover effect
- Icons: User, Building, Bell, Lock
- Mobile-responsive: Full-width buttons

### **Header**
- Back arrow to return to Dashboard
- Page title: "Settings"
- Subtitle: "Manage your account and preferences"
- Sticky positioning for easy navigation

### **Action Buttons**
- **Cancel** - Secondary button, returns to Dashboard
- **Save Changes** - Primary orange button with Save icon
- Loading state while saving
- Positioned at bottom of content

### **Form Styling**
- Uses Invoq Input component
- Consistent spacing and padding
- Labels, helper text, placeholder text
- 2-column responsive grid
- Focus states with orange ring

---

## 🔄 Navigation Flow

```
Dashboard → Settings Icon (Header)
   ↓
Settings Page
   ├── Profile Tab
   ├── Business Details Tab
   ├── Notifications Tab
   └── Security Tab
   
Settings → Back Button or Cancel
   ↓
Dashboard
```

---

## 💾 State Management

### **Profile State**
```typescript
{
  name: 'Raj Kumar',
  email: 'raj@invoq.com',
  phone: '+91 98765 43210',
  role: 'Business Owner'
}
```

### **Business State**
```typescript
{
  businessName: 'Your Business Name',
  gstNumber: '27XXXXX1234X1ZX',
  address: '123 Business Street',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400001',
  country: 'India'
}
```

### **Notification Preferences**
```typescript
{
  emailInvoiceSent: true,
  emailPaymentReceived: true,
  emailInvoiceOverdue: true,
  whatsappReminders: true,
  smsAlerts: false
}
```

---

## 📱 Mobile Responsive

### **Breakpoints:**
- **Mobile (<768px):**
  - Single column layout
  - Full-width sidebar tabs
  - Stacked form fields
  - Reduced padding

- **Desktop (≥1024px):**
  - 4-column grid (1 sidebar + 3 content)
  - 2-column form fields
  - Side navigation panel
  - Generous spacing

---

## 🔧 Technical Implementation

### **Components Used:**
- `Button` - Primary/Secondary variants
- `Input` - With labels, helper text, validation
- Custom toggle switches (CSS-only)
- Lucide React icons
- Form state with `useState` hooks

### **File Locations:**
```
/src/app/components/screens/Settings.tsx    # Settings page
/src/app/components/screens/Dashboard.tsx   # Updated header
/src/app/components/screens/index.ts        # Export Settings
/src/app/App.tsx                            # Added Settings routing
```

---

## ⚡ Features & Interactions

### **Implemented:**
✅ Tab navigation with active states  
✅ Editable text fields with onChange  
✅ Toggle switches for notifications  
✅ Save button with loading state  
✅ Back navigation to Dashboard  
✅ Responsive grid layouts  
✅ Profile picture placeholder  
✅ Business logo placeholder  

### **Future Enhancements:**
🔜 Actual file upload for photos/logos  
🔜 Form validation (email, phone format)  
🔜 Save to backend API  
🔜 Success/error toast notifications  
🔜 2FA setup flow with QR code  
🔜 Password strength indicator  
🔜 Account deletion option  
🔜 Export data feature  
🔜 Theme preferences (dark mode)  
🔜 Language selection  

---

## 🎯 User Experience

### **Seamless Navigation:**
1. User clicks Settings icon in Dashboard header
2. Settings page opens with Profile tab active
3. User can switch between tabs instantly
4. All changes are tracked in state
5. Click "Save Changes" to persist (simulated)
6. Click "Back" or "Cancel" to return to Dashboard

### **Clear Organization:**
- Personal info separate from business info
- Notification preferences in dedicated tab
- Security settings isolated for safety
- Logical grouping of related settings

### **Visual Feedback:**
- Active tab highlighted in orange
- Hover effects on all interactive elements
- Loading spinner on save
- Toggle switches with smooth animation
- Focus rings on form inputs

---

## 📊 Benefits

✅ **Centralized Settings** - All account preferences in one place  
✅ **User Control** - Edit profile, business details, notifications  
✅ **Professional** - Clean, modern interface matching Invoq brand  
✅ **Accessible** - Clear labels, keyboard navigation, focus states  
✅ **Responsive** - Works on mobile, tablet, desktop  
✅ **Extensible** - Easy to add new settings sections  

---

## 🚀 Quick Start

### **Access Settings:**
1. Open Dashboard
2. Click the Settings gear icon in the header (top right)
3. Settings page opens

### **Edit Profile:**
1. Profile tab is active by default
2. Edit any field (Name, Email, Phone, Role)
3. Click "Save Changes"
4. Success! (simulated 1s delay)

### **Update Business Info:**
1. Click "Business Details" in sidebar
2. Update business name, GST, address
3. Upload logo (placeholder for now)
4. Click "Save Changes"

### **Manage Notifications:**
1. Click "Notifications" in sidebar
2. Toggle switches on/off as needed
3. Changes saved on toggle (future: save on submit)

---

**Version**: 1.0  
**Created**: May 25, 2026  
**Feature**: Settings & User Management
