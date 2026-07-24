import React from "react";

// ===============================
// TermsConditions.jsx
// ===============================

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-[#0a0f12] text-white py-12 px-4 font-sans">
      <div className="max-w-4xl mx-auto bg-[#12181b] border border-gray-800 rounded-3xl shadow-2xl p-8 md:p-12">
        {/* Header Section */}
        <header className="border-b border-gray-700 pb-6 mb-8">
          <h1 className="text-4xl font-extrabold text-[#2ecc71] mb-2">
            Terms & Conditions
          </h1>
          <p className="text-gray-400">
            <span className="font-semibold text-gray-300">Effective Date:</span>{" "}
            18 January 2026
          </p>
        </header>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-white">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using{" "}
              <span className="text-[#2ecc71] font-medium">CoinSwitchPay</span>,
              you acknowledge that you have read, understood, and agree to be
              bound by these Terms & Conditions. If you do not agree, please
              refrain from using our services.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-white">
              2. Use of Services
            </h2>
            <p className="mb-4">
              To maintain the integrity of our USDT to INR exchange platform,
              all users must:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none">
              <li className="flex items-start">
                <span className="text-[#2ecc71] mr-2">✔</span> Provide accurate
                and truthful information.
              </li>
              <li className="flex items-start">
                <span className="text-[#2ecc71] mr-2">✔</span> Not engage in any
                fraudulent or illegal activities.
              </li>
              <li className="flex items-start">
                <span className="text-[#2ecc71] mr-2">✔</span> Use the platform
                only for its intended exchange purposes.
              </li>
              <li className="flex items-start">
                <span className="text-[#2ecc71] mr-2">✔</span> Report any
                unauthorized access to their account immediately.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-white">
              3. Governing Law
            </h2>
            <div className="bg-gray-800/40 p-5 rounded-xl border-l-4 border-[#2ecc71]">
              <p>
                These Terms and your use of the platform are governed by and
                construed in accordance with the <strong>laws of India</strong>.
                Any disputes shall be subject to the exclusive jurisdiction of
                the courts in India.
              </p>
            </div>
          </section>

          {/* Section 4 - Policy Updates */}
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-white">
              4. Modifications
            </h2>
            <p>
              We reserve the right to change these terms at any time. Continued
              use of the platform after changes constitutes your acceptance of
              the new terms.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
