"use client";

export default function Sites() {
    return (
        <div className="border border-[#E6E6EB] rounded-[10px] p-4 mt-5 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* LEFT */}
                <div>
                    <h3 className="text-[16px] font-[600] text-[#262833] mb-1">
                        Sites
                    </h3>
                    <p className="text-[13px] text-[#6C6F80] font-[500] tracking-tight leading-relaxed">
                        Which Sites Should This User Have Access To?
                    </p>
                </div>

                {/* RIGHT */}
                <div className="flex flex-wrap gap-3">
                    {[
                        "Hiteshwar Kumar",
                        "Hiteshwar Kumar | Kajabi Expert",
                        "Kajabi Partner Site",
                        "Manoj Kumar",
                    ].map((site, index) => (
                        <label
                            key={index}
                            className="flex items-center gap-2 border border-[#E6E6EB] rounded-[10px] px-4 py-2 text-[14px] font-[500] text-[#262833] cursor-pointer hover:bg-gray-50 transition"
                        >
                            <input
                                type="checkbox"
                                className="w-4 h-4 accent-[#6366F1]"
                            />
                            {site}
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}
