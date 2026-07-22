"use client";
import Link from "next/link";
import { FiArrowLeft, FiSave } from "react-icons/fi";

export default function UserdetailsHeader({ action, userId, onSave, loading, userName }) {
    const isCreate = action === "create";

    return (
        <div className="w-full">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
                {/* Left side: Back Button & Title */}
                <div className="flex items-center gap-3">
                    <Link
                        href="/account-settings/users"
                        className="p-2 rounded-[7px] w-[38px] h-[38px] flex items-center justify-center flex-shrink-0 border border-[#2628331A] transition hover:bg-gray-50"
                    >
                        <FiArrowLeft className="text-[20px] text-[#262833]" />
                    </Link>

                    <h1 className="text-[20px] sm:text-[24px] font-[600] tracking-tight text-[#262833]">
                        {isCreate ? "New User" : (userName || "Edit User")}
                    </h1>
                </div>

                {/* Right side: Buttons */}
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    {/* Suspend User — only on edit */}
                    {!isCreate && (
                        <button className="border border-[#D00306] text-[#D00306] text-[14px] sm:text-[15px] font-[600] px-5 py-2.5 rounded-[10px] hover:bg-[#FF3B30]/5 transition whitespace-nowrap flex-1 sm:flex-none">
                            Suspend User
                        </button>
                    )}

                    {/* Save / Create Button */}
                    <button
                        onClick={onSave}
                        disabled={loading}
                        className="bg-[#262833] border border-[#262833] text-white text-[14px] sm:text-[15px] font-[600] px-6 py-2.5 rounded-[10px] hover:opacity-90 transition flex items-center justify-center gap-2 flex-1 sm:flex-none disabled:opacity-60"
                    >
                        <FiSave className="text-[18px]" />
                        {loading ? "Saving..." : isCreate ? "Create User" : "Save"}
                    </button>
                </div>
            </div>
        </div>
    );
}
