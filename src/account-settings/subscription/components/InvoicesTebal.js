"use client";

import { FiSearch } from "react-icons/fi";


const InvoicesTebal = ({ invoices, loading }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "-";
        try {
            return new Date(dateStr).toLocaleDateString("en-US", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            });
        } catch (e) {
            return dateStr;
        }
    };

    const formatAmount = (amount, currency) => {
        if (amount === undefined || amount === null) return "-";
        const symbolMap = {
            USD: "$",
            INR: "₹",
            EUR: "€",
            GBP: "£",
            CAD: "CA$",
            AUD: "A$",
        };
        const symbol = symbolMap[currency?.toUpperCase()] || currency || "";
        return `${symbol}${Number(amount).toFixed(2)}`;
    };

    if (loading) {
        return (
            <div className="bg-[#FFFFFF] rounded-[10px] mt-5 p-4 sm:p-6 font-sans animate-pulse">
                <div className="p-4 rounded-[10px] border border-[#2628331A]">
                    <div className="h-5 bg-gray-200 rounded w-24 mb-4"></div>
                    <div className="space-y-3">
                        <div className="h-10 bg-gray-200 rounded w-full"></div>
                        <div className="h-10 bg-gray-200 rounded w-full"></div>
                        <div className="h-10 bg-gray-200 rounded w-full"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#FFFFFF] rounded-[10px] mt-5 p-4 sm:p-6 font-sans">
            <div className="mx-auto bg-white">
                <div className="p-4 rounded-[10px] border border-[#2628331A]">
                    <h2 className="text-[16px] font-[600] text-[#262833] mb-3">
                        Invoices
                    </h2>

                    <div className="overflow-auto">
                        <table className="w-full overflow-hidden whitespace-nowrap rounded-md">
                            <thead>
                                <tr className="bg-[#EFEFFF] rounded-md px-4 py-3 text-[12px] font-[500] uppercase text-[#6C6F80]">
                                    <th className="font-[500] p-3 text-left">Invoice</th>
                                    <th className="font-[500] p-3 text-center">Type</th>
                                    <th className="font-[500] p-3 text-center">Billing Period</th>
                                    <th className="font-[500] p-3 text-center">Amount</th>
                                    <th className="font-[500] p-3 text-center">Payment Method</th>
                                    <th className="font-[500] p-3 text-center">Billing Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {invoices && invoices.length > 0 ? (
                                    invoices.map((item, index) => (
                                        <tr
                                            key={item.id || index}
                                            className="border-b border-[#2628331A] hover:bg-gray-50 transition"
                                        >
                                            <td className="py-4 px-4 text-[#262833] text-[15px] font-[600] cursor-pointer underline decoration-dotted decoration-gray-400 underline-offset-4">
                                                {item.invoiceNumber || "N/A"}
                                            </td>
                                            <td className="py-4 font-[500] text-center text-[#262833] text-[15px] px-4 tracking-[-6%]">
                                                {item.planName || "N/A"}
                                            </td>
                                            <td className="py-4 px-4 font-[500] text-center text-[#262833] text-[15px] cursor-pointer">
                                                {item.billingPeriod || "-"}
                                            </td>
                                            <td className="py-4 px-4 font-[600] text-center text-[#262833] text-[15px] cursor-pointer">
                                                {formatAmount(item.amount, item.currency)}
                                            </td>
                                            <td className="py-4 px-4 font-[500] text-center text-[#262833] text-[15px] cursor-pointer">
                                                {item.paymentMethod || "-"}
                                            </td>
                                            <td className="py-4 px-4 font-[500] text-center text-[#262833] text-[15px] cursor-pointer">
                                                {formatDate(item.invoiceDate)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="py-8 text-center text-[#6C6F80] text-[14px] font-[500]">
                                            No invoice history found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoicesTebal;
