import React from 'react';

// Absolute Import pointing to your new modularized component
import StoreSelector from '@/modules/Select-Store/components/StoreSelector';

export default function SelectStore() {
  return (
    <div data-testid="select-store-layout" className="min-h-screen bg-[#F8FAF8] flex flex-col items-center justify-center p-6">
      <StoreSelector />
    </div>
  );
}