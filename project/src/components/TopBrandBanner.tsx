import React from 'react';
import Logo from './Logo';

interface TopBrandBannerProps {
  onNavigateHome?: () => void;
}

export default function TopBrandBanner({ onNavigateHome }: TopBrandBannerProps) {
  const handleHomeClick = () => {
    if (onNavigateHome) {
      onNavigateHome();
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative isolate overflow-hidden border-b border-[#D6CFC7] bg-[#F5F2EB] text-[#1B302C]">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={handleHomeClick}
          aria-label="OneClickObra - Início"
          className="focus:outline-none"
        >
          <Logo size="md" variant="light" showSlogan={false} />
        </button>
      </div>
    </div>
  );
}
