import React from "react";

// ===============================
// RefundPolicy.jsx
// ===============================

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-[#0a0f12] text-white py-12 px-4 font-sans">
      <div className="max-w-4xl mx-auto bg-[#12181b] border border-gray-800 rounded-3xl shadow-2xl p-8 md:p-12">
        {/* Header Section */}
        <header className="border-b border-gray-700 pb-6 mb-8 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-[#2ecc71] mb-2">
            Refund Policy
          </h1>
          <p className="text-gray-400">
            <span className="font-semibold text-gray-300">Effective Date:</span>{" "}
            18 January 2026
          </p>
        </header>

        <div className="space-y-10 text-gray-300 leading-relaxed">
          {/* Section 1: Eligibility */}
          <section>
            <div className="flex items-center mb-4">
              <div className="bg-[#2ecc71]/20 p-2 rounded-lg mr-4">
                <span className="text-[#2ecc71] font-bold text-xl">01</span>
              </div>
              <h2 className="text-2xl font-semibold text-white">
                Refund Eligibility
              </h2>
            </div>
            <p className="mb-4 text-gray-400">
              Refunds are only processed under specific technical circumstances:
            </p>
            <ul className="space-y-3 pl-2">
              <li className="flex items-center border-b border-gray-800 pb-2 italic">
                <span className="text-[#2ecc71] mr-3">●</span> Failed
                transactions where funds were debited but not processed.
              </li>
              <li className="flex items-center border-b border-gray-800 pb-2 italic">
                <span className="text-[#2ecc71] mr-3">●</span> Duplicate
                payments occurring due to platform glitches.
              </li>
              <li className="flex items-center pb-2 italic">
                <span className="text-[#2ecc71] mr-3">●</span> Any verified
                technical processing errors on our end.
              </li>
            </ul>
          </section>

          {/* Section 2: Non-Refundable */}
          <section className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
            <div className="flex items-center mb-4">
              <div className="bg-red-500/20 p-2 rounded-lg mr-4">
                <span className="text-red-500 font-bold text-xl">02</span>
              </div>
              <h2 className="text-2xl font-semibold text-white">
                Non-Refundable Situations
              </h2>
            </div>
            <ul className="space-y-2 list-none text-gray-400">
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✕</span> User mistakes
                (e.g., sending funds to the wrong address).
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✕</span> Incorrect account
                or banking information submitted.
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✕</span> External delays
                caused by bank servers or third-party gateways.
              </li>
            </ul>
          </section>

          {/* Section 3: Contact */}
          <section className="text-center bg-[#1a2125] p-8 rounded-2xl border border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 text-white">
              Need Help with a Refund?
            </h2>
            <p className="mb-6">
              Please raise a ticket within 24 hours of the transaction.
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-6">
              <a
                href="https://coinswitchpay.in"
                className="px-6 py-2 bg-[#2ecc71] text-black font-bold rounded-full hover:bg-[#27ae60] transition-all"
              >
                Visit Website
              </a>
              <a
                href="mailto:support@coinswitchpay.com"
                className="text-[#2ecc71] font-medium hover:underline"
              >
                support@coinswitchpay.com
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
