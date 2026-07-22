"use client";

export default function ContactInformation() {
    // State for preview
    return (

        <div className="mt-5">
            <div className="border border-[#E6E6EB] rounded-[10px] p-4 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* LEFT */}
                    <div>
                        <h3 className="text-[16px] font-[600] text-[#262833] mb-1">
                            Contact Information                        </h3>
                        <p className="text-[13px] text-[#6C6F80] font-[500] tracking-tight leading-relaxed mb-3">
                            If we need to get a hold of you, or mail you stickers or other Kajabi merchandise,
                            it&apos;s great to have this on file!
                        </p>

                    </div>

                    {/* RIGHT */}
                    <div className="border border-[#E6E6EB] rounded-[12px] p-4 sm:p-6 bg-white">
                        <div className="space-y-6">


                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    Address
                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-[#E6E6EB] rounded-[10px] px-3 py-2 text-[14px] focus:outline-none focus:ring-1 focus:ring-[#5B6CFF]"
                                />
                            </div>

                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    Apt/Suite/Etc
                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-[#E6E6EB] rounded-[10px] px-3 py-2 text-[14px] focus:outline-none focus:ring-1 focus:ring-[#5B6CFF]"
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

                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    State/Province/Region                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-[#E6E6EB] rounded-[10px] px-3 py-2 text-[14px] focus:outline-none focus:ring-1 focus:ring-[#5B6CFF]"
                                />
                            </div>


                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    City
                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-[#E6E6EB] rounded-[10px] px-3 py-2 text-[14px] focus:outline-none focus:ring-1 focus:ring-[#5B6CFF]"
                                />
                            </div>

                            {/* LOCATION */}
                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    Zip/Postal Code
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
