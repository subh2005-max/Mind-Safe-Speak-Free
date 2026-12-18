import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-600" />,
    warning: <AlertCircle className="w-4 h-4 text-amber-600" />,
    info: <Info className="w-4 h-4 text-sky-600" />
  };

  const bgColors = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    warning: 'bg-amber-50 border-amber-200 text-amber-950',
    info: 'bg-sky-50 border-sky-200 text-sky-950'
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 max-w-sm pointer-events-none animate-bounce-short">
      <div
        className={`flex items-center space-x-2.5 px-4 py-3 rounded-2xl shadow-soft-lg border backdrop-blur-md ${
          bgColors[toastMessage.type] || bgColors.info
        }`}
      >
        {icons[toastMessage.type] || icons.info}
        <span className="text-xs font-medium leading-snug">{toastMessage.message}</span>
      </div>
    </div>
  );
}
