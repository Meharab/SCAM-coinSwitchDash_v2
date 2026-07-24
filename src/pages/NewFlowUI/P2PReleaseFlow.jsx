import React, { useState } from "react";
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  Wallet,
  ExternalLink,
  PartyPopper,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const P2PReleaseFlow = () => {
  const [released, setReleased] = useState(false);
  const navigate = useNavigate();

  const theme = {
    bg: "#080C10",
    card: "#121820",
    neon: "#00FF9D",
    border: "#1F2937",
    textMuted: "#94A3B8",
  };

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="min-h-screen text-white pb-24 md:pb-6 font-sans"
      style={{ backgroundColor: theme.bg }}
    >
      {!released ? (
        <>
          {/* HEADER */}
          <header
            className="px-4 py-3 flex items-center justify-between border-b"
            style={{
              backgroundColor: theme.card,
              borderColor: theme.border,
            }}
          >
            <div className="flex items-center gap-3">
              <ArrowLeft
                size={24}
                className="cursor-pointer"
                onClick={() => navigate(-1)}
              />
              <h1 className="text-lg font-bold">P2P Sell Order</h1>
            </div>

            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20">
              <Clock size={14} className="text-yellow-500" />
              <span className="text-xs font-mono font-bold text-yellow-500">
                14:24 left
              </span>
            </div>
          </header>

          {/* PAYMENT RECEIVED SCREEN */}
          <main className="max-w-md mx-auto p-6 mt-10">
            <div className="flex flex-col items-center text-center">
              {/* Illustration */}
              <div className="relative mb-8 flex items-center justify-center">
                <div className="w-24 h-24 bg-blue-600/20 rounded-2xl border border-blue-500/30 flex items-center justify-center -rotate-12 translate-x-4">
                  <span className="text-3xl font-black text-blue-400">₹</span>
                </div>

                <div className="z-10 w-28 h-28 bg-[#121820] rounded-3xl border-2 border-[#00FF9D] flex items-center justify-center shadow-[0_0_30px_-5px_#00FF9D]">
                  <Wallet size={48} style={{ color: theme.neon }} />
                </div>

                <div className="absolute -top-2 -right-2 z-20 bg-[#00FF9D] text-black p-1 rounded-full border-4 border-[#080C10]">
                  <CheckCircle2 size={24} />
                </div>
              </div>

              <h2 className="text-2xl font-black mb-3 tracking-tight">
                Payment Received!
              </h2>

              <p
                className="text-sm leading-relaxed mb-10"
                style={{ color: theme.textMuted }}
              >
                The buyer has completed the payment.
                <br />
                Please release{" "}
                <span className="text-white font-bold">USDT</span> to them.
              </p>

              {/* RELEASE BUTTON */}
              <button
                onClick={() => setReleased(true)}
                className="w-full py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-[0_10px_30px_-10px_rgba(0,255,157,0.4)] transition-transform active:scale-95"
                style={{
                  backgroundColor: theme.neon,
                  color: "black",
                }}
              >
                Release USDT
              </button>

              {/* SUPPORT */}
              <div className="mt-8 flex flex-col items-center gap-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">
                  Need Help?
                </p>
                <button
                  className="text-xs font-black uppercase flex items-center gap-1 hover:underline"
                  style={{ color: theme.neon }}
                >
                  Contact Support <ExternalLink size={12} />
                </button>
              </div>
            </div>
          </main>
        </>
      ) : (
        /* RELEASE SUCCESS SCREEN */
        <div className="min-h-screen flex items-center justify-center">
          <div className="max-w-sm w-full p-8 text-center">
            <div className="relative inline-block mb-8">
              <div className="w-32 h-32 rounded-full bg-[#00FF9D]/10 border-4 border-[#00FF9D] flex items-center justify-center shadow-[0_0_60px_-10px_rgba(0,255,157,0.3)]">
                <CheckCircle2 size={64} style={{ color: theme.neon }} />
              </div>

              <PartyPopper
                size={32}
                className="absolute -bottom-2 -right-2 text-yellow-500 animate-bounce"
              />
            </div>

            <h2 className="text-2xl font-black mb-3 tracking-tight">
              USDT Released Successfully!
            </h2>

            <p className="text-sm mb-10" style={{ color: theme.textMuted }}>
              The transaction is complete. The assets have been sent to the
              buyer's wallet.
            </p>

            <button
              onClick={() => {
                setReleased(false);
                navigate("/dashboard");
              }}
              className="w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest border border-[#1F2937] bg-[#121820] hover:bg-white/5 transition-all active:scale-95"
            >
              Done
            </button>
          </div>
        </div>
      )}
      <MobileBottomNav />
    </motion.div>
  );
};

export default P2PReleaseFlow;
