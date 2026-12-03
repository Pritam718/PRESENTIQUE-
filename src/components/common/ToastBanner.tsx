import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ToastBanner: React.FC = () => {
  const { toast, isCartOpen } = useStore();
  if (!toast || isCartOpen) return null;

  return (
    <div className="fixed bottom-36 lg:bottom-22 right-4 sm:right-6 z-50 animate-fade-up pointer-events-none">
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0B2240] text-[#FAF6F0] shadow-xl border border-[#C99E48]/40 text-sm font-medium">
        {toast.tone === 'success' ? (
          <CheckCircle2 className="w-4 h-4 text-[#E2C27D] shrink-0" />
        ) : (
          <Info className="w-4 h-4 text-[#E2C27D] shrink-0" />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
