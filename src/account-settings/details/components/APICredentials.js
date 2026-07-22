"use client";
import { FiCopy } from "react-icons/fi";

export default function APICredentials() {
    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
    };
    return (
        <div className="mt-5">
            <div className="border border-[#E6E6EB] rounded-[10px] p-4 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* LEFT */}
                    <div>
                        <h3 className="text-[16px] font-[600] text-[#262833] mb-1">
                            API Credentials
                        </h3>
                        <p className="text-[13px] text-[#6C6F80] font-[500] leading-relaxed">
                            The API credentials for this account.
                        </p>
                    </div>

                    {/* RIGHT */}
                    <div className="border border-[#E6E6EB] rounded-[12px] p-4 sm:p-6 bg-white">
                        <div className="space-y-6">

                            {/* API KEY */}
                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    API Key
                                </label>

                                <div className="relative">
                                    <input
                                        type="text"
                                        value="sk_test_123456789"
                                        readOnly
                                        className="w-full border border-[#E6E6EB] rounded-[10px] px-3 py-2 pr-10 text-[14px]
      focus:outline-none focus:ring-1 focus:ring-[#5B6CFF]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => copyToClipboard("sk_test_123456789")}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6C6F80]"
                                    >
                                        <FiCopy size={16} />
                                    </button>
                                </div>
                            </div>


                            {/* API SECRET */}
                            <div>
                                <label className="block text-[12px] font-medium uppercase text-[#6C6F80] mb-2">
                                    API Secret
                                </label>

                                <div className="relative">
                                    <input
                                        type="text"
                                        value="sk_secret_987654321"
                                        readOnly
                                        className="w-full border border-[#E6E6EB] rounded-[10px] px-3 py-2 pr-10 text-[14px]
      focus:outline-none focus:ring-1 focus:ring-[#5B6CFF]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => copyToClipboard("sk_secret_987654321")}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6C6F80]"
                                    >
                                        <FiCopy size={16} />
                                    </button>
                                </div>
                            </div>


                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
