"use client";

import { FiShoppingCart, FiUsers, FiMail, FiGlobe } from "react-icons/fi";
import { BsDiagram3 } from "react-icons/bs";
import { HiOutlineUserAdd } from "react-icons/hi";

export default function PlanUsage({ usage, loading, onManagePortal }) {
    if (loading) {
        return (
            <div className="bg-[#FFFFFF] rounded-[10px] mt-5 p-4 sm:p-6 font-sans animate-pulse">
                <div className="space-y-6">
                    <div className="mb-5">
                        <div className="h-5 bg-gray-200 rounded w-24 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-48"></div>
                    </div>
                    {/* Cards Skeleton */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div
                                key={i}
                                className="border border-[#0000001A] rounded-[10px] p-4 space-y-4 h-[125px]"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="h-5 bg-gray-200 rounded w-24"></div>
                                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                                </div>
                                <div className="h-[5px] w-full bg-gray-200 rounded-[20px]" />
                                <div className="flex items-center justify-between">
                                    <div className="h-4 bg-gray-200 rounded w-20"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const items = [
        {
            title: "Products",
            used: usage?.products?.used ?? 0,
            limit: usage?.products?.limit ?? 20,
            get value() { return `${this.used} created`; },
            get remaining() { return `${Math.max(0, this.limit - this.used)} remaining`; },
            icon: <FiShoppingCart size={18} />,
        },
        {
            title: "Funnels",
            used: usage?.funnels?.used ?? 0,
            limit: usage?.funnels?.limit ?? 100,
            get value() { return `${this.used} created`; },
            get remaining() { return `${Math.max(0, this.limit - this.used)} remaining`; },
            icon: <BsDiagram3 size={18} />,
        },
        {
            title: "Contacts",
            used: usage?.contacts?.used ?? 0,
            limit: usage?.contacts?.limit ?? 1000,
            get value() { return `${this.used} of ${this.limit}`; },
            get remaining() { return `${Math.max(0, this.limit - this.used)} remaining`; },
            icon: <FiUsers size={18} />,
        },
        {
            title: "Extra Admin User",
            used: usage?.extraAdminUsers?.used ?? 0,
            limit: usage?.extraAdminUsers?.limit ?? 5,
            get value() { return `${this.used} of ${this.limit}`; },
            get remaining() { return `${Math.max(0, this.limit - this.used)} remaining`; },
            icon: <HiOutlineUserAdd size={18} />,
        },
        {
            title: "Marketing Emails",
            used: usage?.marketingEmails?.used ?? 0,
            limit: usage?.marketingEmails?.limit ?? 40000,
            get value() { return `${this.used.toLocaleString()} sent this mo`; },
            get remaining() { return `${Math.max(0, this.limit - this.used).toLocaleString()} remaining`; },
            icon: <FiMail size={18} />,
        },
        {
            title: "Websites",
            used: usage?.websites?.used ?? 0,
            limit: usage?.websites?.limit ?? 3,
            get value() { return `${this.used} of ${this.limit}`; },
            get remaining() { return `${Math.max(0, this.limit - this.used)} remaining`; },
            icon: <FiGlobe size={18} />,
        },
    ];

    return (
        <div className="bg-[#FFFFFF] rounded-[10px] mt-5 p-4 sm:p-6 font-sans">
            <div className="space-y-6">
                <div className="mb-5">
                    <h2 className="text-[16px] font-[600] text-[#262833] tracking-tight">
                        Plan Usage
                    </h2>
                    <p className="text-[13px] font-[500] text-[#6C6F80]">
                        See Usage Across All Core Features.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {items.map((item, index) => {
                        const pct = item.limit > 0 ? Math.min(100, Math.round((item.used / item.limit) * 100)) : 0;
                        const isCloseOrLimit = item.used >= item.limit;

                        return (
                            <div
                                key={index}
                                className="border border-[#0000001A] rounded-[10px] p-4 space-y-4"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-[15px] font-[500] text-[#262833]">
                                        <span className="text-[#645EFD]">
                                            {item.icon}
                                        </span>
                                        {item.title}
                                    </div>
                                    <span className="text-[12px] font-[500] text-[#6C6F80]">
                                        {item.value}
                                    </span>
                                </div>

                                {/* Progress Bar */}
                                <div className="h-[5px] w-full bg-[#D9D9D9] rounded-[20px] overflow-hidden">
                                    <div
                                        className="h-full bg-[#645EFD] rounded-[20px] transition-all duration-500"
                                        style={{ width: `${pct}%` }}
                                    />
                                </div>

                                <div className="flex items-center justify-between font-[500] text-[12px]">
                                    <span className="text-[#6C6F80]">
                                        {item.remaining}
                                    </span>

                                    {/* {isCloseOrLimit && (
                                        <button
                                            onClick={onManagePortal}
                                            className="text-[#645EFD] text-[12px] font-[500] underline hover:opacity-80 transition"
                                        >
                                            Upgrade Plan
                                        </button>
                                    )} */}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
