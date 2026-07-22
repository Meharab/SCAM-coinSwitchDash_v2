"use client";

import { useState } from "react";

export default function Role() {
    const [selected, setSelected] = useState("unchecked");

    return (

        <div className="border border-[#E6E6EB] rounded-[10px] p-4 mt-5 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* LEFT */}
                <div>
                    <h3 className="text-[16px] font-[600] text-[#262833] mb-1">
                        Role                 </h3>
                    <p className="text-[13px] text-[#6C6F80] font-[#6C6F80] font-[500] tracking-tight leading-relaxed mb-3">
                        Role controls how much access the user has.              </p>


                </div>

                {/* RIGHT */}
                <div>


                    <div className="space-y-4">

                        {/* OPTION 1 */}
                        <div
                            className={` border border-[#0000001A] rounded-[10px] p-4 cursor-pointer ${selected === "unchecked"
                                }`}
                            onClick={() => setSelected("unchecked")}
                        >
                            <div className="flex gap-3">
                                <input
                                    type="radio"
                                    checked={selected === "unchecked"}
                                    readOnly
                                    className="mt-1 w-4 h-4 flex-shrink-0 accent-[#6366F1]"
                                />
                                <div className="w-full">
                                    <p className="text-[14px] font-[500] text-[#262833] mb-1">
                                        Administrator
                                    </p>
                                    <p className="text-[12px] font-[500] text-[#6C6F80]">
                                        Administrators have the same permission as owners, with the exception of Payments
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* OPTION 2 */}
                        <div
                            className={`border border-[#0000001A] rounded-[10px] p-4 cursor-pointer ${selected === "prechecked"

                                }`}
                            onClick={() => setSelected("prechecked")}
                        >
                            <div className="flex gap-3">
                                <input
                                    type="radio"
                                    checked={selected === "prechecked"}
                                    readOnly
                                    className="mt-1 w-4 h-4 flex-shrink-0 accent-[#6366F1]"
                                />
                                <div>
                                    <p className="text-[14px] font-[500] text-[#262833] mb-1">
                                    Assistant                                  </p>
                                    <p className="text-[12px] font-[500] text-[#6C6F80]">
                                   Assistants are able to delete and modify site content, but cannot see financial report data                                 </p>
                                </div>
                            </div>
                        </div>

                        {/* OPTION 3 */}
                        <div
                            className={`border border-[#0000001A] rounded-[10px] p-4 cursor-pointer ${selected === "disabled"

                                }`}
                            onClick={() => setSelected("disabled")}
                        >
                            <div className="flex gap-3">
                                <input
                                    type="radio"
                                    checked={selected === "disabled"}
                                    readOnly
                                    className="mt-1 w-4 h-4 flex-shrink-0 accent-[#6366F1]"
                                />
                                <div>
                                    <p className="text-[14px] font-[500] text-[#262833] mb-1">
                                    Support Specialist
                                    </p>
                                    <p className="text-[12px] font-[500] text-[#6C6F80]">
  Support Specialists can moderate comments and manage people                         </p>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </div>
        </div>

    );
}







