

import React, { useState } from "react";
import {
    ArrowLeft,
    Clock,
    ShieldCheck,
    Copy,
    CheckCircle2,
    Upload,
} from "lucide-react";

const P2PPaymentFlow = () => {
    const [step, setStep] = useState(1);
    // 1 = Confirm Sell
    // 2 = Waiting
    // 3 = Payment Received
    // 4 = Released

    const theme = {
        bg: "#0B1118",
        card: "#111827",
        border: "#1F2937",
        neon: "#00F5A0",
        success: "#00D395",
        danger: "#FF4D4D",
        muted: "#6B7280",
    };

    const orderData = {
        merchant: "BTCX India",
        tradeId: "#P2P45B21",
        amount: "158,400",
        quantity: "1,500 USDT",
        rate: "105.6",
        timeLeft: "14:23",
    };

    const steps = [
        "Order Created",
        "Waiting Payment",
        "Payment Received",
        "Released",
    ];

    return (
        <div
            className="min-h-screen text-white font-sans"
            style={{ backgroundColor: theme.bg }}
        >
            {/* HEADER */}
            <header
                className="px-4 md:px-10 py-5 flex items-center justify-between border-b sticky top-0 z-50"
                style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
                <div className="flex items-center gap-4">
                    <ArrowLeft size={22} style={{ color: theme.neon }} />
                    <h1 className="text-sm md:text-lg font-black uppercase">
                        P2P Sell Order
                    </h1>
                </div>

                <div className="flex items-center gap-2 bg-red-500/10 px-3 py-1.5 rounded-xl border border-red-500/20">
                    <Clock size={14} className="text-red-400" />
                    <span className="text-xs font-bold text-red-400">
                        {orderData.timeLeft} left
                    </span>
                </div>
            </header>

            {/* ================= MOBILE ================= */}
            <div className="block md:hidden p-4 space-y-6">
                {/* Merchant Card */}
                <div
                    className="p-5 rounded-3xl border"
                    style={{ backgroundColor: theme.card, borderColor: theme.border }}
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center font-black"
                            style={{ backgroundColor: theme.neon, color: theme.bg }}
                        >
                            B
                        </div>
                        <div>
                            <p className="font-black">{orderData.merchant}</p>
                            <p className="text-xs text-gray-400">
                                Trade {orderData.tradeId}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Step Based Rendering */}
                {step === 1 && (
                    <div className="space-y-5">
                        <div
                            className="p-5 rounded-3xl border"
                            style={{ backgroundColor: theme.card, borderColor: theme.border }}
                        >
                            <p className="text-sm text-gray-400">You Will Receive</p>
                            <p
                                className="text-2xl font-black"
                                style={{ color: theme.neon }}
                            >
                                ₹ {orderData.amount}
                            </p>
                        </div>

                        <button
                            onClick={() => setStep(2)}
                            className="w-full py-4 rounded-2xl font-black uppercase tracking-wider transition-all active:scale-95"
                            style={{
                                backgroundColor: theme.neon,
                                color: theme.bg,
                                boxShadow: `0 0 20px ${theme.neon}`,
                            }}
                        >
                            Confirm Sell
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="text-center space-y-6">
                        <div className="animate-pulse">
                            <CheckCircle2
                                size={60}
                                style={{ color: theme.neon }}
                                className="mx-auto"
                            />
                        </div>
                        <p className="text-lg font-bold">Waiting for Buyer Payment</p>

                        <button
                            onClick={() => setStep(3)}
                            className="w-full py-4 rounded-2xl font-black"
                            style={{ backgroundColor: theme.neon, color: theme.bg }}
                        >
                            Simulate Payment Received
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div className="text-center space-y-6">
                        <CheckCircle2
                            size={60}
                            style={{ color: theme.success }}
                            className="mx-auto"
                        />
                        <p className="text-lg font-bold">Payment Received</p>

                        <button
                            onClick={() => setStep(4)}
                            className="w-full py-4 rounded-2xl font-black"
                            style={{
                                backgroundColor: theme.neon,
                                color: theme.bg,
                                boxShadow: `0 0 20px ${theme.neon}`,
                            }}
                        >
                            Release USDT
                        </button>
                    </div>
                )}

                {step === 4 && (
                    <div className="text-center space-y-6">
                        <CheckCircle2
                            size={70}
                            style={{ color: theme.success }}
                            className="mx-auto"
                        />
                        <p className="text-xl font-black">USDT Released Successfully!</p>

                        <button
                            className="w-full py-4 rounded-2xl font-black"
                            style={{ backgroundColor: theme.neon, color: theme.bg }}
                        >
                            Done
                        </button>
                    </div>
                )}
            </div>

            {/* ================= WEB ================= */}
            <div className="hidden md:flex max-w-7xl mx-auto p-10 gap-10">
                {/* LEFT SIDE */}
                <div className="w-5/12 space-y-6">
                    <div
                        className="p-6 rounded-3xl border"
                        style={{ backgroundColor: theme.card, borderColor: theme.border }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div
                                className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl"
                                style={{ backgroundColor: theme.neon, color: theme.bg }}
                            >
                                B
                            </div>
                            <div>
                                <h3 className="font-black text-lg flex items-center gap-2">
                                    {orderData.merchant}
                                    <ShieldCheck size={16} className="text-blue-500" />
                                </h3>
                                <p className="text-xs text-gray-400">
                                    Trade {orderData.tradeId}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-400 text-sm">
                                    Amount to Receive
                                </span>
                                <span
                                    className="text-xl font-black"
                                    style={{ color: theme.neon }}
                                >
                                    ₹ {orderData.amount}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400 text-sm">Receive</span>
                                <span className="font-bold">{orderData.quantity}</span>
                            </div>
                        </div>
                    </div>

                    {/* Progress Tracker */}
                    <div
                        className="p-6 rounded-3xl border space-y-4"
                        style={{ backgroundColor: theme.card, borderColor: theme.border }}
                    >
                        {steps.map((s, index) => (
                            <div
                                key={index}
                                className={`flex items-center gap-3 text-sm font-bold ${step >= index + 1 ? "text-[#00F5A0]" : "text-gray-500"
                                    }`}
                            >
                                <div
                                    className={`w-4 h-4 rounded-full ${step >= index + 1
                                        ? "bg-[#00F5A0]"
                                        : "bg-gray-600"
                                        }`}
                                />
                                {s}
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="w-7/12">
                    <div
                        className="p-10 rounded-3xl border text-center space-y-8"
                        style={{ backgroundColor: theme.card, borderColor: theme.border }}
                    >
                        {step === 1 && (
                            <>
                                <p className="text-lg font-black">
                                    Confirm Your Sell Order
                                </p>
                                <button
                                    onClick={() => setStep(2)}
                                    className="w-full py-5 rounded-2xl font-black uppercase tracking-wider transition-all active:scale-95"
                                    style={{
                                        backgroundColor: theme.neon,
                                        color: theme.bg,
                                        boxShadow: `0 0 25px ${theme.neon}`,
                                    }}
                                >
                                    Confirm Sell
                                </button>
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <CheckCircle2
                                    size={80}
                                    style={{ color: theme.neon }}
                                    className="mx-auto animate-pulse"
                                />
                                <p className="text-xl font-bold">
                                    Waiting for Buyer Payment
                                </p>
                                <button
                                    onClick={() => setStep(3)}
                                    className="w-full py-4 rounded-2xl font-black"
                                    style={{ backgroundColor: theme.neon, color: theme.bg }}
                                >
                                    Simulate Payment
                                </button>
                            </>
                        )}

                        {step === 3 && (
                            <>
                                <CheckCircle2
                                    size={80}
                                    style={{ color: theme.success }}
                                    className="mx-auto"
                                />
                                <p className="text-xl font-bold">Payment Received</p>
                                <button
                                    onClick={() => setStep(4)}
                                    className="w-full py-5 rounded-2xl font-black"
                                    style={{
                                        backgroundColor: theme.neon,
                                        color: theme.bg,
                                        boxShadow: `0 0 25px ${theme.neon}`,
                                    }}
                                >
                                    Release USDT
                                </button>
                            </>
                        )}

                        {step === 4 && (
                            <>
                                <CheckCircle2
                                    size={90}
                                    style={{ color: theme.success }}
                                    className="mx-auto"
                                />
                                <p className="text-2xl font-black">
                                    USDT Released Successfully!
                                </p>
                                <button
                                    className="w-full py-4 rounded-2xl font-black"
                                    style={{ backgroundColor: theme.neon, color: theme.bg }}
                                >
                                    Done
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default P2PPaymentFlow;