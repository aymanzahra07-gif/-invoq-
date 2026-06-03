import { useState } from 'react';
import { Button, Input } from '../invoq';
import {
  ArrowLeft,
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  FileText,
  Bell,
  Lock,
  CreditCard,
  Save,
  Upload,
} from 'lucide-react';

interface SettingsProps {
  onBack: () => void;
}

export function Settings({ onBack }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'business' | 'notifications' | 'security'>('profile');
  const [isSaving, setIsSaving] = useState(false);

  // Profile state
  const [profile, setProfile] = useState({
    name: 'Raj Kumar',
    email: 'raj@invoq.com',
    phone: '+91 98765 43210',
    role: 'Business Owner',
  });

  // Business state
  const [business, setBusiness] = useState({
    businessName: 'Your Business Name',
    gstNumber: '27XXXXX1234X1ZX',
    address: '123 Business Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    country: 'India',
  });

  // Notification preferences
  const [notifications, setNotifications] = useState({
    emailInvoiceSent: true,
    emailPaymentReceived: true,
    emailInvoiceOverdue: true,
    whatsappReminders: true,
    smsAlerts: false,
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      // Show success message (you can add a toast notification here)
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[var(--cream-base)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--border)] px-3 md:px-6 py-3 md:py-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center gap-2 md:gap-4">
          <button
            onClick={onBack}
            className="p-2.5 md:p-2 hover:bg-[var(--orange-100)] rounded-lg transition-colors min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center"
          >
            <ArrowLeft className="h-5 w-5 text-[var(--charcoal-900)]" />
          </button>
          <div>
            <h1 className="text-base md:text-lg font-semibold text-[var(--charcoal-900)]">Settings</h1>
            <p className="text-xs md:text-sm text-[var(--charcoal-600)] hidden sm:block">Manage your account and preferences</p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-3 md:px-6 py-4 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-2 md:p-4 shadow-[var(--shadow-subtle-md)] flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible">
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex-shrink-0 lg:w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-lg transition-colors text-left min-h-[44px] ${
                  activeTab === 'profile'
                    ? 'bg-[var(--orange-100)] text-[var(--orange-500)]'
                    : 'text-[var(--charcoal-600)] hover:bg-[var(--cream-base)]'
                }`}
              >
                <User className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
                <span className="font-medium text-sm md:text-base whitespace-nowrap">Profile</span>
              </button>
              <button
                onClick={() => setActiveTab('business')}
                className={`flex-shrink-0 lg:w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-lg transition-colors text-left min-h-[44px] ${
                  activeTab === 'business'
                    ? 'bg-[var(--orange-100)] text-[var(--orange-500)]'
                    : 'text-[var(--charcoal-600)] hover:bg-[var(--cream-base)]'
                }`}
              >
                <Building2 className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
                <span className="font-medium text-sm md:text-base whitespace-nowrap">Business</span>
              </button>
              <button
                onClick={() => setActiveTab('notifications')}
                className={`flex-shrink-0 lg:w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-lg transition-colors text-left min-h-[44px] ${
                  activeTab === 'notifications'
                    ? 'bg-[var(--orange-100)] text-[var(--orange-500)]'
                    : 'text-[var(--charcoal-600)] hover:bg-[var(--cream-base)]'
                }`}
              >
                <Bell className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
                <span className="font-medium text-sm md:text-base whitespace-nowrap">Notifications</span>
              </button>
              <button
                onClick={() => setActiveTab('security')}
                className={`flex-shrink-0 lg:w-full flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-lg transition-colors text-left min-h-[44px] ${
                  activeTab === 'security'
                    ? 'bg-[var(--orange-100)] text-[var(--orange-500)]'
                    : 'text-[var(--charcoal-600)] hover:bg-[var(--cream-base)]'
                }`}
              >
                <Lock className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
                <span className="font-medium text-sm md:text-base whitespace-nowrap">Security</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg p-4 md:p-6 shadow-[var(--shadow-subtle-md)]">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-4 md:space-y-6">
                  <div>
                    <h2 className="text-lg md:text-xl font-semibold text-[var(--charcoal-900)] mb-1 md:mb-2">Profile Information</h2>
                    <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
                      Update your personal details and contact information
                    </p>
                  </div>

                  {/* Profile Picture */}
                  <div className="flex items-center gap-4 md:gap-6 pb-4 md:pb-6 border-b border-[var(--border)]">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[var(--orange-500)] flex items-center justify-center text-white text-xl md:text-2xl font-bold flex-shrink-0">
                      RK
                    </div>
                    <div className="flex-1 min-w-0">
                      <Button variant="secondary" size="sm">
                        <Upload className="h-4 w-4" />
                        <span className="hidden sm:inline">Upload Photo</span>
                        <span className="sm:hidden">Upload</span>
                      </Button>
                      <p className="text-[10px] md:text-xs text-[var(--charcoal-600)] mt-2">JPG, PNG or GIF. Max 2MB</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                    <Input
                      label="Full Name"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                    <Input
                      label="Phone Number"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                    <Input
                      label="Role"
                      value={profile.role}
                      onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {/* Business Tab */}
              {activeTab === 'business' && (
                <div className="space-y-4 md:space-y-6">
                  <div>
                    <h2 className="text-lg md:text-xl font-semibold text-[var(--charcoal-900)] mb-1 md:mb-2">Business Details</h2>
                    <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
                      This information appears on your invoices
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                    <div className="md:col-span-2">
                      <Input
                        label="Business Name"
                        value={business.businessName}
                        onChange={(e) => setBusiness({ ...business, businessName: e.target.value })}
                      />
                    </div>
                    <Input
                      label="GST Number"
                      value={business.gstNumber}
                      onChange={(e) => setBusiness({ ...business, gstNumber: e.target.value })}
                      helperText="Your GST registration number"
                    />
                    <Input
                      label="Address"
                      value={business.address}
                      onChange={(e) => setBusiness({ ...business, address: e.target.value })}
                    />
                    <Input
                      label="City"
                      value={business.city}
                      onChange={(e) => setBusiness({ ...business, city: e.target.value })}
                    />
                    <Input
                      label="State"
                      value={business.state}
                      onChange={(e) => setBusiness({ ...business, state: e.target.value })}
                    />
                    <Input
                      label="PIN Code"
                      value={business.pincode}
                      onChange={(e) => setBusiness({ ...business, pincode: e.target.value })}
                    />
                    <Input
                      label="Country"
                      value={business.country}
                      onChange={(e) => setBusiness({ ...business, country: e.target.value })}
                    />
                  </div>

                  {/* Business Logo */}
                  <div className="pt-4 md:pt-6 border-t border-[var(--border)]">
                    <label className="block text-xs md:text-sm font-medium text-[var(--charcoal-900)] mb-3">
                      Business Logo
                    </label>
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-20 h-20 md:w-24 md:h-24 border-2 border-dashed border-[var(--border)] rounded-lg flex items-center justify-center bg-[var(--cream-base)] flex-shrink-0">
                        <FileText className="h-6 w-6 md:h-8 md:w-8 text-[var(--charcoal-300)]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Button variant="secondary" size="sm">
                          <Upload className="h-4 w-4" />
                          <span className="hidden sm:inline">Upload Logo</span>
                          <span className="sm:hidden">Upload</span>
                        </Button>
                        <p className="text-[10px] md:text-xs text-[var(--charcoal-600)] mt-2">
                          Appears on invoices. PNG or SVG
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="space-y-4 md:space-y-6">
                  <div>
                    <h2 className="text-lg md:text-xl font-semibold text-[var(--charcoal-900)] mb-1 md:mb-2">
                      Notification Preferences
                    </h2>
                    <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
                      Choose how you want to be notified about invoice activities
                    </p>
                  </div>

                  <div className="space-y-3 md:space-y-4">
                    <div className="flex items-start md:items-center justify-between gap-3 py-3 border-b border-[var(--border)]">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm md:text-base text-[var(--charcoal-900)]">Invoice Sent</p>
                        <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
                          Get notified when an invoice is successfully sent
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 mt-1 md:mt-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={notifications.emailInvoiceSent}
                          onChange={(e) =>
                            setNotifications({ ...notifications, emailInvoiceSent: e.target.checked })
                          }
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[var(--orange-500)] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--orange-500)]"></div>
                      </label>
                    </div>

                    <div className="flex items-start md:items-center justify-between gap-3 py-3 border-b border-[var(--border)]">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm md:text-base text-[var(--charcoal-900)]">Payment Received</p>
                        <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
                          Get notified when a payment is received
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 mt-1 md:mt-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={notifications.emailPaymentReceived}
                          onChange={(e) =>
                            setNotifications({ ...notifications, emailPaymentReceived: e.target.checked })
                          }
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[var(--orange-500)] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--orange-500)]"></div>
                      </label>
                    </div>

                    <div className="flex items-start md:items-center justify-between gap-3 py-3 border-b border-[var(--border)]">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm md:text-base text-[var(--charcoal-900)]">Invoice Overdue</p>
                        <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
                          Get notified when an invoice becomes overdue
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 mt-1 md:mt-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={notifications.emailInvoiceOverdue}
                          onChange={(e) =>
                            setNotifications({ ...notifications, emailInvoiceOverdue: e.target.checked })
                          }
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[var(--orange-500)] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--orange-500)]"></div>
                      </label>
                    </div>

                    <div className="flex items-start md:items-center justify-between gap-3 py-3 border-b border-[var(--border)]">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm md:text-base text-[var(--charcoal-900)]">WhatsApp Reminders</p>
                        <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
                          Send payment reminders via WhatsApp
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 mt-1 md:mt-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={notifications.whatsappReminders}
                          onChange={(e) =>
                            setNotifications({ ...notifications, whatsappReminders: e.target.checked })
                          }
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[var(--orange-500)] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--orange-500)]"></div>
                      </label>
                    </div>

                    <div className="flex items-start md:items-center justify-between gap-3 py-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm md:text-base text-[var(--charcoal-900)]">SMS Alerts</p>
                        <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
                          Receive critical alerts via SMS
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 mt-1 md:mt-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={notifications.smsAlerts}
                          onChange={(e) =>
                            setNotifications({ ...notifications, smsAlerts: e.target.checked })
                          }
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[var(--orange-500)] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--orange-500)]"></div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="space-y-4 md:space-y-6">
                  <div>
                    <h2 className="text-lg md:text-xl font-semibold text-[var(--charcoal-900)] mb-1 md:mb-2">Security Settings</h2>
                    <p className="text-xs md:text-sm text-[var(--charcoal-600)]">
                      Manage your password and security preferences
                    </p>
                  </div>

                  <div className="space-y-3 md:space-y-4">
                    <Input label="Current Password" type="password" placeholder="Enter current password" />
                    <Input label="New Password" type="password" placeholder="Enter new password" />
                    <Input label="Confirm New Password" type="password" placeholder="Confirm new password" />
                  </div>

                  <div className="pt-4 md:pt-6 border-t border-[var(--border)]">
                    <h3 className="font-medium text-sm md:text-base text-[var(--charcoal-900)] mb-3 md:mb-4">Two-Factor Authentication</h3>
                    <p className="text-xs md:text-sm text-[var(--charcoal-600)] mb-3 md:mb-4">
                      Add an extra layer of security to your account
                    </p>
                    <Button variant="secondary">Enable 2FA</Button>
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="flex flex-col sm:flex-row sm:justify-end gap-2 md:gap-3 mt-6 md:mt-8 pt-4 md:pt-6 border-t border-[var(--border)]">
                <Button variant="secondary" onClick={onBack} className="w-full sm:w-auto">
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleSave} loading={isSaving} className="w-full sm:w-auto">
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
