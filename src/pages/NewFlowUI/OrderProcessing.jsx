import React from "react";
import MobileBottomNav from "../../components/new/MobileBottomNav";

const OrderProcessing = () => {
  const theme = {
    bg: "#080C10",
    card: "#121820",
    neon: "#00FF9D",
    border: "#1F2937",
    textMuted: "#94A3B8",
  };

  return (
    <div
      style={{ backgroundColor: theme.bg }}
      className="min-h-screen flex md:items-start items-center justify-center 
                       px-4 md:px-6 
                       py-6 md:py-16 
                       pb-24 md:pb-6
                       text-white font-sans"
    >
      {/* Main Container */}
      <div
        className="w-full max-w-2xl md:max-w-3xl 
                           p-8 md:p-14 
                           rounded-[30px] md:rounded-[40px] 
                           border shadow-2xl 
                           relative overflow-hidden text-center"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        {/* Top Accent Glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 
                                w-52 md:w-72 
                                h-20 md:h-28 
                                blur-[70px] md:blur-[100px] 
                                opacity-20"
          style={{ backgroundColor: theme.neon }}
        ></div>

        {/* Success Icon */}
        <div className="relative mb-6 md:mb-8">
          <div
            className="mx-auto w-20 h-20 md:w-24 md:h-24 
                                   rounded-full flex items-center justify-center 
                                   border-4 animate-pulse"
            style={{
              borderColor: theme.neon,
              boxShadow: `0 0 25px ${theme.neon}44`,
            }}
          >
            <svg
              className="w-10 h-10 md:w-12 md:h-12"
              style={{ fill: theme.neon }}
              viewBox="0 0 24 24"
            >
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          </div>
        </div>

        {/* Text Info */}
        <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-3">
          Sell Order Created
        </h2>

        <p
          style={{ color: theme.textMuted }}
          className="text-base md:text-lg max-w-md mx-auto leading-relaxed"
        >
          Your <span className="text-white font-bold">1,500 USDT</span> has been
          sold. Payment will be processed shortly.
        </p>

        {/* Timeline Section */}
        <div className="mt-10 md:mt-14 mb-10 md:mb-14 max-w-sm md:max-w-md mx-auto">
          <div className="space-y-0 relative">
            {/* Vertical Line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gray-800"></div>

            {/* Step 1 */}
            <div className="relative flex items-center gap-6 pb-10">
              <div
                className="z-10 w-10 h-10 rounded-full flex items-center justify-center text-xs border-2"
                style={{
                  backgroundColor: theme.card,
                  borderColor: theme.neon,
                  color: theme.neon,
                }}
              >
                ✓
              </div>
              <div className="text-left">
                <p className="font-bold text-white">Order Created</p>
                <p style={{ color: theme.textMuted }} className="text-xs">
                  Apr 24, 2024, 10:03 AM
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex items-center gap-6 pb-10">
              <div
                className="z-10 w-10 h-10 rounded-full flex items-center justify-center text-xs border-2"
                style={{
                  backgroundColor: theme.card,
                  borderColor: "#F59E0B",
                }}
              >
                🕒
              </div>
              <div className="text-left">
                <p className="font-bold text-[#F59E0B]">Processing Payment</p>
                <p style={{ color: theme.textMuted }} className="text-xs">
                  IMPS within 30-60 minutes
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex items-center gap-6">
              <div className="z-10 w-10 h-10 rounded-full flex items-center justify-center text-xs border-2 border-gray-700 bg-gray-900 opacity-50">
                🏦
              </div>
              <div className="text-left opacity-50">
                <p className="font-bold">Payment Sent</p>
                <p style={{ color: theme.textMuted }} className="text-xs">
                  Funds reaching your bank
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Done Button */}
        <button
          className="w-full max-w-xs md:max-w-sm 
                               py-4 md:py-5 
                               rounded-2xl 
                               font-black text-lg 
                               transition-all 
                               hover:scale-105 active:scale-95 
                               shadow-lg"
          style={{
            backgroundColor: theme.neon,
            color: theme.bg,
            boxShadow: `0 10px 30px ${theme.neon}33`,
          }}
        >
          DONE
        </button>

        {/* Footer */}
        <p
          className="mt-8 md:mt-10 text-[10px] uppercase tracking-[3px]"
          style={{ color: theme.border }}
        >
          Transaction ID: #USDT-99281-SELL
        </p>
      </div>
      <MobileBottomNav />
    </div>
  );
};

export default OrderProcessing;
