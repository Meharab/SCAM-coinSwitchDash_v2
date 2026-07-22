import React from 'react';
import { HiOutlineCreditCard } from 'react-icons/hi';

const ButtonLoader = () => (
    <svg className="animate-spin h-5 w-5 text-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
);

export default function BillingDashboard({ details, loading, onManagePortal, activeAction }) {
    if (loading) {
        return (
            <div className="bg-[#FFFFFF] rounded-[10px] p-4 sm:p-6 font-sans animate-pulse">
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-4 sm:p-6 rounded-[10px] border border-[#0000001A] h-[220px] flex flex-col justify-between">
                            <div className="space-y-3">
                                <div className="h-5 bg-gray-200 rounded w-1/4"></div>
                                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                            </div>
                            <div className="h-11 bg-gray-200 rounded w-1/3"></div>
                        </div>
                        <div className="bg-white p-4 sm:p-6 rounded-[10px] border border-[#0000001A] h-[220px] flex flex-col justify-between">
                            <div className="space-y-3">
                                <div className="h-5 bg-gray-200 rounded w-1/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                                <div className="h-10 bg-gray-100 rounded w-full"></div>
                            </div>
                            <div className="h-11 bg-gray-200 rounded w-1/3"></div>
                        </div>
                    </div>
                    <div className="bg-white p-4 sm:p-6 rounded-[10px] border border-[#0000001A] h-[90px] flex justify-between items-center">
                        <div className="space-y-2 w-1/3">
                            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                            <div className="h-5 bg-gray-200 rounded w-2/3"></div>
                        </div>
                        <div className="h-10 bg-gray-200 rounded w-1/4"></div>
                    </div>
                </div>
            </div>
        );
    }

    const handleScrollToInvoices = () => {
        const section = document.getElementById("invoices-section");
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    const statusColors = {
        ACTIVE: "bg-green-50 text-green-700 border-green-200",
        TRIAL: "bg-blue-50 text-blue-700 border-blue-200",
        CANCELED: "bg-red-50 text-red-700 border-red-200",
        PAST_DUE: "bg-amber-50 text-amber-700 border-amber-200",
    };
    
    const statusClass = statusColors[details?.planStatus?.toUpperCase()] || "bg-gray-50 text-gray-600 border-gray-200";

    const nextPaymentDateStr = details?.nextPaymentDate
        ? new Date(details.nextPaymentDate).toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
          })
        : null;

    const trialEndStr = details?.trialEndAt
        ? new Date(details.trialEndAt).toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
          })
        : null;

    return (
        <div className="bg-[#FFFFFF] rounded-[10px] p-4 sm:p-6 font-sans">
            <div className="space-y-6">
                {/* Top Section: Plan and Billing Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Plan Card */}
                    <div className="bg-white p-4 sm:p-6 rounded-[10px] border border-[#0000001A] flex flex-col justify-between min-h-[220px]">
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="bg-[#EFEFFF] text-[#645EFD] px-4 py-1 rounded-[10px] text-[12px] font-[500] border border-[#645EFD]">
                                    {details?.planType || "Monthly"}
                                </span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-[600] border uppercase ${statusClass}`}>
                                    {details?.planStatus || "INACTIVE"}
                                </span>
                            </div>
                            <h2 className="text-[18px] text-[#262833] font-[600] tracking-tight mb-2">
                                {details?.planName || "Community Developers Plan"}
                            </h2>
                            <p className="text-[#6C6F80] font-[500] text-[13px] leading-relaxed mb-6">
                                {details?.planStatus?.toUpperCase() === "TRIAL" && trialEndStr
                                    ? `Your trial is active and will end on ${trialEndStr}. Upgrade to keep access.`
                                    : "Exploring Kajabi? This Account Shows You All Our Awesomeness...But To Sell Something You Need To Upgrade."}
                            </p>
                        </div>
                        <button
                            onClick={() => onManagePortal("upgrade")}
                            disabled={activeAction !== null}
                            className="bg-[#262833] text-white px-8 py-3 rounded-[10px] font-[600] hover:bg-black transition-all flex items-center justify-center gap-2 w-[170px] h-[48px] disabled:opacity-75 disabled:cursor-not-allowed"
                        >
                            {activeAction === "upgrade" ? <ButtonLoader /> : "Upgrade Plan"}
                        </button>
                    </div>

                    {/* Billing Info Card */}
                    <div className="bg-white p-4 sm:p-6 rounded-[10px] border border-[#0000001A] flex flex-col justify-between min-h-[220px]">
                        <div>
                            <h2 className="text-[18px] text-[#262833] font-[600] tracking-tight mb-1">Billing Info</h2>
                            <p className="text-[#6C6F80] font-[500] text-[13px] leading-relaxed">
                                Change Your Payment Method And Billing Address
                            </p>

                            {details?.cardLast4 ? (
                                <div className="mt-4 p-3 bg-gray-50 rounded-[8px] border border-gray-100 flex items-center gap-3">
                                    <HiOutlineCreditCard className="text-[#645EFD] text-[20px]" />
                                    <div>
                                        <p className="text-[14px] font-[600] text-[#262833]">
                                            {details?.cardBrand} ending in •••• {details?.cardLast4}
                                        </p>
                                        <p className="text-[11px] text-[#6C6F80] font-[500]">
                                            Active Gateway: {details?.activeGateway ? details.activeGateway.toUpperCase() : "STRIPE"}
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-gray-400 font-[400] text-[12px] italic mt-4">
                                    No payment card currently saved on file.
                                </p>
                            )}
                        </div>
                        <button
                            onClick={() => onManagePortal("edit")}
                            disabled={activeAction !== null}
                            className="text-[#262833] border-[#2628331A] border px-8 py-3 rounded-[10px] font-[600] hover:text-white hover:bg-black transition-all flex items-center justify-center gap-2 w-[170px] h-[48px] mt-4 disabled:opacity-75 disabled:cursor-not-allowed"
                        >
                            {activeAction === "edit" ? <ButtonLoader /> : "Edit Details"}
                        </button>
                    </div>
                </div>

                {/* Bottom Section: Upcoming Bill */}
                <div className="bg-white p-4 sm:p-6 rounded-[10px] border border-[#0000001A] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="space-y-1">
                        <h3 className="text-[18px] font-[600] text-[#262833]">Your Upcoming Bill</h3>
                        <p className="text-[#645EFD] font-[600] text-[13px]">
                            {details?.nextPaymentAmount !== undefined ? `$${details.nextPaymentAmount}.00 USD` : "$0.00 USD"}
                            {nextPaymentDateStr && (
                                <span className="text-[#6C6F80] font-[500] text-[12px] ml-2">
                                    (Due on {nextPaymentDateStr})
                                </span>
                            )}
                        </p>
                    </div>
                    <button
                        onClick={handleScrollToInvoices}
                        className="flex items-center gap-2 border border-[#2628331A] text-[#262833] px-6 py-2.5 rounded-[10px] text-[15px] font-[600] hover:bg-gray-50 transition-all"
                    >
                        View Invoice
                    </button>
                </div>
            </div>
        </div>
    );
}
