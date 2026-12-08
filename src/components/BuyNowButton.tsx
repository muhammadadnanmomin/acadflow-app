'use client';

import { useState } from 'react';

interface BuyNowButtonProps {
  checkoutUrl: string | null;
  priceDisplay: string;
}

export default function BuyNowButton({ checkoutUrl, priceDisplay }: BuyNowButtonProps) {
  const [isOpening, setIsOpening] = useState(false);

  if (!checkoutUrl) {
    return (
      <div className="space-y-2.5">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gray-200 text-gray-500 font-semibold text-base cursor-not-allowed border border-gray-300"
        >
          <span>Buy Now – {priceDisplay}</span>
        </button>
        <p
          role="status"
          className="text-sm text-[#5A4A24] bg-[#FDF8EC] border border-[#E7D8B1] rounded-lg px-4 py-2.5"
        >
          Topmate checkout link is not configured yet. Please add{' '}
          <code className="font-mono text-xs bg-white/80 px-1.5 py-0.5 rounded border border-[#E7D8B1]">
            NEXT_PUBLIC_TOPMATE_GENERAL_AGRICULTURE_URL
          </code>{' '}
          in your environment settings to activate checkout.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          setIsOpening(true);
          window.setTimeout(() => setIsOpening(false), 2000);
        }}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#1B4D3E] text-white font-semibold text-base shadow-sm hover:bg-[#143D30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] transition-colors"
      >
        <span>{isOpening ? 'Opening Topmate Checkout…' : `Buy Now – ${priceDisplay}`}</span>
        <svg
          className="w-4 h-4 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </a>
      <p className="text-xs text-[#4B5563]">
        Secure checkout &amp; instant PDF delivery powered by Topmate (opens in a new tab).
      </p>
    </div>
  );
}

