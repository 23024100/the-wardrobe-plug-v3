
import React from 'react';

interface NotificationTooltipProps {
  message: string;
  isVisible: boolean;
}

export const NotificationTooltip: React.FC<NotificationTooltipProps> = ({ message, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-4 duration-300">
      <div className="bg-black text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-2xl">
        {message}
      </div>
    </div>
  );
};
