import React, { useState } from "react";
import {
  ArrowLeft,
  Clock,
  Copy,
  Upload,
  ShieldCheck,
  Building2,
  Smartphone,
  CheckCircle2,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useNavigate } from "react-router-dom";

const PaymentFlow = () => {
  // State to toggle between UPI and Bank based on user selection in previous step
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const navigate = useNavigate();

  const orderData = {
    merchant: "BTCX India",
    tradeId: "#P2P45B21",
    amount: "158,400",
    quantity: "1,500 USDT",
    rate: "105.6",
    timeLeft: "14:23",
    // Exact data from image_432fd5.jpg
    bank: {
      name: "Bank of India",
      holder: "John Kumar",
      accountNumber: "XXXX XXXX 9876",
      ifsc: "BKID0001234",
    },
    // Exact data from image_37c6ce.jpg
    upi: {
      id: "example@upi",
      holder: "John Kumar",
    },
  };

  const theme = {
    bg: "#0B1118",
    card: "#111827",
    neon: "#00D395",
    border: "#1F2937",
    muted: "#6B7280",
  };

  return (
    <div
      className="min-h-screen text-white pb-24 md:pb-6 font-sans pb-10"
      style={{ backgroundColor: theme.bg }}
    >
      {/* Header */}
      <header
        className="px-4 md:px-10 py-5 flex items-center justify-between border-b sticky top-0 z-50 shadow-2xl"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="flex items-center gap-4">
          <ArrowLeft
            size={22}
            style={{ color: theme.neon }}
            className="cursor-pointer"
          />
          <h1 className="text-md font-black uppercase tracking-tight">
            {paymentMethod === "bank"
              ? "Complete Bank Transfer"
              : "Complete UPI Payment"}
          </h1>
        </div>
        <div className="flex items-center gap-2 bg-[#ff4d4d]/10 px-3 py-1.5 rounded-xl border border-[#ff4d4d]/20">
          <Clock size={14} className="text-[#ff4d4d]" />
          <span className="text-[11px] font-black text-[#ff4d4d]">
            {orderData.timeLeft} left
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT: Merchant & Order Summary (Fixed on Web) */}
          <div className="w-full lg:w-5/12 space-y-4 lg:sticky lg:top-28 h-fit">
            <div
              className="p-6 rounded-[2rem] border"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl"
                  style={{ backgroundColor: theme.neon, color: theme.bg }}
                >
                  B
                </div>
                <div>
                  <h3 className="text-base font-black flex items-center gap-1 uppercase tracking-tighter">
                    {orderData.merchant}{" "}
                    <ShieldCheck size={16} className="text-blue-500" />
                  </h3>
                  <p
                    className="text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: theme.muted }}
                  >
                    P2P Trade {orderData.tradeId}
                  </p>
                </div>
              </div>

              <div
                className="p-5 rounded-2xl border space-y-4"
                style={{ backgroundColor: theme.bg, borderColor: theme.border }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 size={14} style={{ color: theme.neon }} />
                  <span
                    className="text-[10px] font-black uppercase tracking-widest"
                    style={{ color: theme.neon }}
                  >
                    Order Summary
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-bold text-gray-500 uppercase">
                    Amount to Pay
                  </span>
                  <span
                    className="text-xl font-black"
                    style={{ color: theme.neon }}
                  >
                    ₹ {orderData.amount}
                  </span>
                </div>
                <div
                  className="flex justify-between items-center border-t border-dashed pt-4"
                  style={{ borderColor: theme.border }}
                >
                  <span className="text-[11px] font-bold text-gray-500 uppercase">
                    Receive
                  </span>
                  <span className="text-sm font-black tracking-tight">
                    {orderData.quantity}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Payment Details (Bank or UPI) */}
          <div className="w-full lg:w-7/12 space-y-6">
            <div
              className="p-6 md:p-8 rounded-[2.5rem] border"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              {/* Method Switch Logic based on image_432fd5 vs image_37c6ce */}
              <h4
                className="text-[11px] font-black uppercase tracking-[0.2em] mb-6"
                style={{ color: theme.muted }}
              >
                {paymentMethod === "bank"
                  ? "Step 1: Make Bank Transfer To"
                  : "Step 1: Pay with UPI"}
              </h4>

              {paymentMethod === "bank" ? (
                /* BANK LAYOUT (image_432fd5) */
                <div className="space-y-4">
                  <div
                    className="p-5 rounded-2xl border bg-[#0B1118]"
                    style={{ borderColor: theme.border }}
                  >
                    <div
                      className="flex items-center gap-4 border-b pb-4 mb-4"
                      style={{ borderColor: theme.border }}
                    >
                      <Building2 size={24} style={{ color: theme.neon }} />
                      <div>
                        <p className="text-sm font-black uppercase tracking-tight">
                          {orderData.bank.name}
                        </p>
                        <p
                          className="text-[10px] font-bold"
                          style={{ color: theme.muted }}
                        >
                          Holder: {orderData.bank.holder}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <div>
                          <p
                            className="text-[9px] font-black uppercase mb-1"
                            style={{ color: theme.muted }}
                          >
                            Account Number
                          </p>
                          <p className="text-base font-black tracking-widest">
                            {orderData.bank.accountNumber}
                          </p>
                        </div>
                        <button className="flex items-center gap-1 text-[10px] font-black p-2 rounded-lg bg-white/5 border border-white/10 active:scale-95 transition-all">
                          <Copy size={12} style={{ color: theme.neon }} />
                        </button>
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <p
                            className="text-[9px] font-black uppercase mb-1"
                            style={{ color: theme.muted }}
                          >
                            IFSC Code
                          </p>
                          <p className="text-sm font-black tracking-widest">
                            {orderData.bank.ifsc}
                          </p>
                        </div>
                        <button className="flex items-center gap-1 text-[10px] font-black p-2 rounded-lg bg-white/5 border border-white/10">
                          <Copy size={12} style={{ color: theme.neon }} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* UPI LAYOUT (image_37c6ce) */
                <div
                  className="p-5 rounded-2xl border flex items-center justify-between transition-all"
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center border text-[9px] font-black text-[#00D395] border-[#00D395]/20 bg-[#00D395]/5">
                      UPI
                    </div>
                    <div>
                      <p className="text-sm font-black tracking-tight">
                        {orderData.upi.id}
                      </p>
                      <p
                        className="text-[10px] font-bold uppercase"
                        style={{ color: theme.muted }}
                      >
                        Holder:{" "}
                        <span className="text-gray-300">
                          {orderData.upi.holder}
                        </span>
                      </p>
                    </div>
                  </div>
                  <button
                    className="flex items-center gap-1 text-[10px] font-black px-4 py-2 rounded-xl border border-[#00D395]/30 bg-[#00D395]/10"
                    style={{ color: theme.neon }}
                  >
                    <Copy size={12} /> COPY
                  </button>
                </div>
              )}

              {/* UTR & Confirmation - Common for both */}
              <div className="mt-8 space-y-5">
                <div className="space-y-2">
                  <label
                    className="text-[10px] font-black uppercase tracking-widest ml-1"
                    style={{ color: theme.muted }}
                  >
                    Step 2: Confirm Transaction
                  </label>
                  <input
                    type="text"
                    placeholder="Enter 12-digit UTR / Transaction ID"
                    className="w-full bg-[#0B1118] border p-4 rounded-2xl text-sm font-black outline-none focus:border-[#00D395] transition-all"
                    style={{ borderColor: theme.border }}
                  />
                </div>

                <div
                  className="border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-white/5 transition-all"
                  style={{ borderColor: theme.border }}
                >
                  <Upload size={24} style={{ color: theme.neon }} />
                  <p className="text-[11px] font-black uppercase tracking-tighter">
                    Attach Payment Screenshot
                  </p>
                  <p
                    className="text-[9px] font-bold"
                    style={{ color: theme.muted }}
                  >
                    Required for verification
                  </p>
                </div>

                <button
                  onClick={() => navigate("/p2p-realese-flow")}
                  className="w-full py-5 rounded-2xl bg-[#00D395] text-[#0B1118] font-black text-sm uppercase tracking-widest shadow-xl active:scale-[0.98] transition-all"
                >
                  I HAVE PAID
                </button>

                <p
                  className="text-center text-[9px] font-bold uppercase tracking-tight px-6 leading-relaxed"
                  style={{ color: theme.muted }}
                >
                  Complete payment within 15 minutes to avoid automatic
                  cancellation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <MobileBottomNav />
    </div>
  );
};

export default PaymentFlow;
