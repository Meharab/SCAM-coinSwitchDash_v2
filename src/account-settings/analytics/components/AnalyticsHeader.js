"use client";
import { FiSave } from "react-icons/fi";
export default function AnalyticsHeader() {
    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <h1 className="text-[20px] sm:text-[24px] font-[600] tracking-tight text-[#262833]">
                        Analytics
                    </h1>
                </div>
                <button className="bg-[#262833] flex items-center gap-2 text-white text-[15px] font-[600] px-9 py-2 rounded-[10px] hover:opacity-90 transition">
                    <FiSave className="text-[18px]" />
                    Save
                </button>
            </div>
        </div>
    );
}
