import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0a0f12] text-white p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto bg-[#12181b] border border-gray-800 rounded-2xl p-8 shadow-xl">
        {/* Header Section */}
        <header className="border-b border-gray-700 pb-6 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#2ecc71]">
            Privacy Policy
          </h1>
          <p className="text-gray-400 mt-2">Last Updated: October 2023</p>
        </header>

        <div className="space-y-8">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-[#2ecc71] flex items-center">
              <span className="mr-3">1.</span> Information We Collect
            </h2>
            <p className="text-gray-300 mb-4">
              To provide a seamless USDT to INR exchange experience, we collect
              the following data:
            </p>
            <ul className="list-disc pl-8 space-y-2 text-gray-300">
              <li>Full Name</li>
              <li>Mobile Number</li>
              <li>State/Region Information</li>
              <li>IP Address</li>
              <li>Browser Information</li>
              <li>Device Information</li>
              <li>Website Usage Data</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-[#2ecc71] flex items-center">
              <span className="mr-3">2.</span> How We Use Your Information
            </h2>
            <ul className="list-disc pl-8 space-y-2 text-gray-300">
              <li>Provide and improve our services</li>
              <li>Customer support and communication</li>
              <li>Prevent fraud and misuse</li>
              <li>Maintain platform security</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-[#2ecc71] flex items-center">
              <span className="mr-3">3.</span> Sharing of Information
            </h2>
            <div className="bg-red-900/20 border-l-4 border-red-500 p-4 rounded-r-md">
              <p className="text-gray-300 italic">
                <strong>Important:</strong> We do not sell, rent, or trade user
                personal information to any third parties.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="bg-gray-800/30 p-6 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4 text-[#2ecc71]">
              4. Contact Us
            </h2>
            <div className="space-y-2 text-gray-300">
              <p>
                <span className="font-medium">Website:</span>{" "}
                <a
                  href="https://coinswitchpay.in"
                  className="hover:text-[#2ecc71] underline decoration-dotted transition-colors"
                >
                  https://coinswitchpay.in
                </a>
              </p>
              <p>
                <span className="font-medium">Email:</span>{" "}
                <a
                  href="mailto:support@coinswitchpay.com"
                  className="hover:text-[#2ecc71] transition-colors"
                >
                  support@coinswitchpay.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
