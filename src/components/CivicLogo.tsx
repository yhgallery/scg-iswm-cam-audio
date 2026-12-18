import React, { useState } from 'react';

interface CivicLogoProps {
  onClick?: () => void;
}

export const CivicLogo: React.FC<CivicLogoProps> = ({ onClick }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-lg py-0.5 pr-1 transition-opacity hover:opacity-90 active:opacity-80 shrink-0"
      aria-label="Singapore City Gallery Home"
    >
      {!imgError ? (
        <img
          src="/assets/aistudio/image_9c3234e2.png"
          alt="Singapore City Gallery — Urban Redevelopment Authority"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-12 w-auto max-w-[180px] object-contain object-left mix-blend-multiply"
        />
      ) : (
        <div className="min-w-0">
          <div className="text-[14px] font-bold tracking-tight text-[#1e3a5f] leading-tight whitespace-nowrap">
            Singapore City Gallery
          </div>
          <div className="text-[11px] font-medium text-slate-500 leading-tight whitespace-nowrap">
            Urban Redevelopment Authority
          </div>
        </div>
      )}
    </button>
  );
};
