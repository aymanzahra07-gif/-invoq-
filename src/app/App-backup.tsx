import { useState } from 'react';
import { Dashboard, InvoiceBuilder, InvoicePreview, SendInvoice, Settings } from './components/screens';
import type { InvoiceData } from './components/screens';

type Screen = 'dashboard' | 'create-invoice' | 'preview' | 'send' | 'settings';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);

  const handleCreateInvoice = () => {
    setCurrentScreen('create-invoice');
  };

  const handlePreview = (data: InvoiceData) => {
    setInvoiceData(data);
    setCurrentScreen('preview');
  };

  const handleSend = () => {
    setCurrentScreen('send');
  };

  const handleSuccess = () => {
    setCurrentScreen('dashboard');
    setInvoiceData(null);
  };

  const handleOpenSettings = () => {
    setCurrentScreen('settings');
  };

  const handleBack = () => {
    if (currentScreen === 'create-invoice' || currentScreen === 'settings') {
      setCurrentScreen('dashboard');
    } else if (currentScreen === 'preview') {
      setCurrentScreen('create-invoice');
    } else if (currentScreen === 'send') {
      setCurrentScreen('preview');
    }
  };

  return (
    <div className="min-h-screen">
      {currentScreen === 'dashboard' && (
        <Dashboard
          onCreateInvoice={handleCreateInvoice}
          onViewInvoice={(id) => console.log('View:', id)}
          onOpenSettings={handleOpenSettings}
        />
      )}
      {currentScreen === 'create-invoice' && (
        <InvoiceBuilder onBack={handleBack} onPreview={handlePreview} />
      )}
      {currentScreen === 'preview' && invoiceData && (
        <InvoicePreview onBack={handleBack} onSend={handleSend} invoiceData={invoiceData} />
      )}
      {currentScreen === 'send' && invoiceData && (
        <SendInvoice onBack={handleBack} onSuccess={handleSuccess} invoiceData={invoiceData} />
      )}
      {currentScreen === 'settings' && (
        <Settings onBack={handleBack} />
      )}
    </div>
  );
}

export default App;
