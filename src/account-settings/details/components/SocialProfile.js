"use client";

export default function SocialProfile() {

    // State for preview

    return (

        <div className="mt-5">
            <div className="border border-[#E6E6EB] rounded-[10px] p-4 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* LEFT */}
                    <div>
                        <h3 className="text-[16px] font-[600] text-[#262833] mb-1">
                            Social Profile
                        </h3>
                        <p className="text-[13px] text-[#6C6F80] font-[#6C6F80] font-[500] tracking-tight leading-relaxed mb-3">
                            Edit information displayed publicly in communities.
                        </p>

                    </div>

                    {/* RIGHT */}
                    <div className="border border-[#E6E6EB] rounded-[12px] p-4 sm:p-6 bg-white">
                        <div className="space-y-6">

                            {/* BIO */}
                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    Bio
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder=""
                                    className="w-full resize-none border border-[#E6E6EB] rounded-[10px] px-3 py-2 text-[14px] focus:outline-none focus:ring-1 focus:ring-[#5B6CFF]"
                                />
                            </div>

                            {/* PRONOUN */}
                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    Pronoun
                                </label>
                                <select
                                    className="outline-none w-full border border-[#E6E6EB] rounded-[10px] px-3 py-2 text-[14px] font-medium text-[#111827]"
                                >
                                    <option value="">(None specified)</option>
                                    <option>He / Him</option>
                                    <option>She / Her</option>
                                    <option>They / Them</option>
                                </select>
                            </div>

                            {/* LOCATION */}
                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-[#E6E6EB] rounded-[10px] px-3 py-2 text-[14px] focus:outline-none focus:ring-1 focus:ring-[#5B6CFF]"
                                />
                            </div>

                        </div>
                    </div>



                </div>
            </div>

        </div>
    );
}
