import React, { useState } from "react";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  ShieldAlert,
  HelpCircle,
  CheckCircle2,
  User,
  CreditCard,
} from "lucide-react";
import MobileBottomNav from "../../components/new/MobileBottomNav";
import { useLocation } from "react-router-dom";
import { raiseDispute } from "../../api/auth";

const WaitingPayment = () => {
  const location = useLocation();
  const paymentMethod = location.state?.paymentMethod;
  const orderId = location.state?.orderId;
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [disputeReason, setDisputeReason] = useState("");
  const [disputeLoading, setDisputeLoading] = useState(false);

  const handleRaiseDispute = async () => {
    try {
      setDisputeLoading(true);

      await raiseDispute({
        orderId: orderId,
        reason: disputeReason,
      });
      setShowDisputeModal(false);
    } catch (error) {
      alert(error.message);
    } finally {
      setDisputeLoading(false);
    }
  };

  const account =
    paymentMethod?.methodType === "UPI"
      ? {
          type: "UPI",
          upiId: paymentMethod.details.upiId,
          holder: paymentMethod.details.holderName,
        }
      : {
          type: "BANK_TRANSFER",
          bank: paymentMethod?.details.bankName,
          holder: paymentMethod?.details.accountHolderName,
          number: paymentMethod?.details.accountNumber,
          ifsc: paymentMethod?.details.ifscCode,
          branch: paymentMethod?.details.branchName,
        };

  const theme = {
    bg: "#080C10",
    card: "#121820",
    neon: "#00FF9D",
    border: "#1F2937",
    textMuted: "#94A3B8",
  };

  const orderData = {
    orderId: "P2P46758329",
    amount: "158,400",
    timeLeft: "14:43",
    // merchant: "BTCX India",
    account: {
      bank: "Bank",
      holder: "Account Holder's Name",
      number: "Account Number",
      ifsc: "IFSC Code",
    },
  };

  return (
    <div
      className="min-h-screen pb-24 md:pb-6 text-white font-sans"
      style={{ backgroundColor: theme.bg }}
    >
      {/* --- HEADER --- */}
      <header
        className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between border-b"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="flex items-center gap-3">
          <ArrowLeft
            size={24}
            className="cursor-pointer hover:text-[#00FF9D]"
          />
          <h1 className="text-lg font-bold">P2P Sell Order</h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20">
          <Clock size={14} className="text-yellow-500" />
          <span className="text-xs font-mono font-bold text-yellow-500">
            {orderData.timeLeft} left
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* --- LEFT SECTION: Status & Illustration --- */}
          <div
            className="w-full lg:w-1/2 flex flex-col items-center text-center p-6 rounded-3xl border"
            style={{ backgroundColor: theme.card, borderColor: theme.border }}
          >
            {/* Lottie/Illustration Placeholder */}
            <div className="relative mb-6">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-[#00FF9D]/5 rounded-full flex items-center justify-center animate-pulse">
                <Clock
                  size={80}
                  style={{ color: theme.neon }}
                  className="opacity-20 absolute"
                />
                <div className="z-10 bg-black/40 p-6 rounded-2xl backdrop-blur-sm border border-white/5">
                  <User size={48} style={{ color: theme.neon }} />
                </div>
              </div>
              <div className="absolute -top-2 -right-2 bg-[#00FF9D] text-black p-1.5 rounded-full">
                <CheckCircle2 size={20} />
              </div>
            </div>

            <h2 className="text-xl md:text-2xl font-black mb-2">
              Waiting for Buyer's Payment...
            </h2>
            <p
              className="text-sm leading-relaxed max-w-sm"
              style={{ color: theme.textMuted }}
            >
              Please wait while{" "}
              <span className="text-white font-bold">{orderData.merchant}</span>{" "}
              completes the payment. You will be notified once the transfer is
              done.
            </p>
          </div>

          {/* --- RIGHT SECTION: Order & Account Details --- */}
          <div className="w-full lg:w-1/2 space-y-4">
            <div
              className="p-5 rounded-2xl border"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: theme.textMuted }}
                  >
                    Order ID
                  </span>
                  <span className="text-sm font-mono font-bold">
                    {orderData.orderId}
                  </span>
                </div>
                <div className="flex justify-between items-center border-t border-white/5 pt-3">
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: theme.textMuted }}
                  >
                    Amount to Receive
                  </span>
                  <span
                    className="text-xl font-black"
                    style={{ color: theme.neon }}
                  >
                    ₹ {orderData.amount}
                  </span>
                </div>
              </div>

              {/* Receiving Account Box */}
              <div className="mt-6 p-4 rounded-xl bg-black/40 border border-white/5 space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <CreditCard size={14} style={{ color: theme.neon }} />
                  <span
                    className="text-[10px] font-black uppercase tracking-widest"
                    style={{ color: theme.neon }}
                  >
                    Receiving {account.type === "UPI" ? "UPI" : "Bank"} Details
                  </span>
                </div>

                {account.type === "UPI" ? (
                  <div className="space-y-2 text-xs">
                    <div>
                      <p style={{ color: theme.textMuted }}>UPI ID</p>
                      <p className="font-bold">{account.upiId}</p>
                    </div>
                    <div>
                      <p style={{ color: theme.textMuted }}>Holder Name</p>
                      <p className="font-bold">{account.holder}</p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-y-3 text-xs">
                    <div>
                      <p style={{ color: theme.textMuted }}>Bank</p>
                      <p className="font-bold">{account.bank}</p>
                    </div>
                    <div>
                      <p style={{ color: theme.textMuted }}>Holder Name</p>
                      <p className="font-bold">{account.holder}</p>
                    </div>
                    <div>
                      <p style={{ color: theme.textMuted }}>Account Number</p>
                      <p className="font-bold tracking-wider">
                        {account.number}
                      </p>
                    </div>
                    <div>
                      <p style={{ color: theme.textMuted }}>IFSC Code</p>
                      <p className="font-bold">{account.ifsc}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Security Pin Display */}
              <div className="mt-4 flex justify-between items-center px-1">
                <span
                  className="text-xs font-bold"
                  style={{ color: theme.textMuted }}
                >
                  Security
                </span>
                <span className="tracking-[0.3em] text-lg font-bold">
                  •••••
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={() => setShowDisputeModal(true)}
                className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500/20 transition-all flex items-center justify-center gap-2"
              >
                <ShieldAlert size={18} />
                Raise Dispute
              </button>

              <div className="flex flex-col items-center gap-1 pt-2">
                <p
                  className="text-[11px] font-bold"
                  style={{ color: theme.textMuted }}
                >
                  Need Help?
                </p>
                <button
                  className="text-xs font-black uppercase tracking-tighter flex items-center gap-1 hover:underline"
                  style={{ color: theme.neon }}
                >
                  Contact Support <ExternalLink size={12} />
                </button>
              </div>

              {showDisputeModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                  <div className="bg-[#121820] w-full max-w-md p-6 rounded-2xl border border-[#1F2937]">
                    <h3 className="text-lg font-bold mb-4">Raise Dispute</h3>

                    <textarea
                      placeholder="Enter dispute reason..."
                      value={disputeReason}
                      onChange={(e) => setDisputeReason(e.target.value)}
                      className="w-full h-28 p-3 rounded-lg bg-black/40 border border-white/10 text-sm outline-none"
                    />

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => setShowDisputeModal(false)}
                        className="flex-1 py-2 rounded-lg bg-gray-700 text-sm"
                      >
                        Cancel
                      </button>

                      <button
                        onClick={handleRaiseDispute}
                        disabled={disputeLoading}
                        className="flex-1 py-2 rounded-lg bg-red-500 text-sm font-bold disabled:opacity-50"
                      >
                        {disputeLoading ? "Raising..." : "Submit"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <MobileBottomNav />
    </div>
  );
};

export default WaitingPayment;
