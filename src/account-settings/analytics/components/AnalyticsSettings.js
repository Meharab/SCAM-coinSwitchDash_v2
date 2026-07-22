"use client";

export default function AnalyticsSettings() {
    return (
        <div className="bg-white  rounded-[10px] mt-5 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

                {/* Left Text */}
                <div>
                    <h3 className="text-[16px] font-[600] text-[#262833] tracking-tight">
                        Analytics
                    </h3>
                    <p className="text-[13px] text-[#6C6F80] font-[500] mt-1">
                        Change Your Account Tracking Preferences
                    </p>
                </div>

                {/* Right Options */}
                <div className="md:col-span-2 space-y-3">
                    <h3 className="text-[16px] font-[600] text-[#262833] tracking-tight">
                        Kajabi Analytics
                    </h3>

                    {/* Option 1 */}
                    <label className="flex items-center gap-3 border border-[#0000001A] rounded-[10px] px-4 py-4 cursor-pointer">
                        <input
                            type="radio"
                            name="analytics"
                            defaultChecked
                            className="h-4 w-4 accent-[#645EFD]"
                        />
                        <span className="text-[14px] font-[500] text-[#262833]">
                            Allow Tracking On All Events
                        </span>
                    </label>

                    {/* Option 2 */}
                    <label className="flex items-center gap-3 border border-[#E6E6EB] rounded-[10px] px-4 py-4 cursor-pointer">
                        <input
                            type="radio"
                            name="analytics"
                            className="h-4 w-4 accent-[#645EFD]"
                        />
                        <span className="text-[14px] font-[500] text-[#262833]">
                            Block All Event Tracking
                        </span>
                    </label>

                    {/* Option 3 */}
                    <label className="flex items-center gap-3 border border-[#E6E6EB] rounded-[10px] px-4 py-4 cursor-pointer">
                        <input
                            type="radio"
                            name="analytics"
                            className="h-4 w-4 accent-[#645EFD]"
                        />
                        <span className="text-[14px] font-[500] text-[#262833]">
                            Allow Tracking On Defined Events
                        </span>
                    </label>

                </div>
            </div>
        </div>
    );
}
