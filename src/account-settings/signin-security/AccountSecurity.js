"use client";

import { useState, useEffect } from "react";
import { FiLock, FiShield } from "react-icons/fi";
import ChangePasswordModal from "./modal/Change-Password";
import { axiosRequest } from "../../_config/apiClient";
import { showSuccess, showError } from "../../_config/toastUtil";
import { Toaster } from "react-hot-toast";

export default function AccountSecurity() {
    const [openPasswordModal, setOpenPasswordModal] = useState(false);
    const [twoFactor, setTwoFactor] = useState(false);
    const [loadingToggle, setLoadingToggle] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axiosRequest("get", "/user/getProfile");
                const profile = response?.data?.data || response?.data;
                setTwoFactor(!!profile?.twoFactorEnabled);
            } catch (err) {
                console.error("Error fetching 2FA status:", err);
            }
        };
        fetchProfile();
    }, []);

    const handleToggle2FA = async (checked) => {
        if (loadingToggle) return;
        try {
            setLoadingToggle(true);
            const response = await axiosRequest("post", "/user/toggle-2fa", { enabled: checked });
            if (response?.success || response?.data?.success) {
                setTwoFactor(checked);
                showSuccess(response?.message || `2FA successfully turned ${checked ? "on" : "off"}`);
            } else {
                showError(response?.message || "Failed to update 2FA configuration");
            }
        } catch (err) {
            console.error("Error toggling 2FA:", err);
            showError(err?.response?.data?.message || "Failed to change 2FA setting");
        } finally {
            setLoadingToggle(false);
        }
    };

    return (
        <div>
            <Toaster position="top-right" />
            {/* Password */}
            <div className="bg-white rounded-[10px] p-4 sm:p-6 mt-4">
                {/* Left text + Right card */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-center">
                    {/* Left text */}
                    <div>
                        <h3 className="text-[16px] font-[600] tracking-tight text-[#262833]">
                            Password
                        </h3>
                        <p className="text-[13px] font-[500] text-[#6C6F80] tracking-tight">
                            Keep your account secure by changing your password at least every 120 days.
                        </p>
                    </div>

                    {/* Right card */}
                    <div className="border border-[#0000001A] rounded-[10px] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="h-[38px] w-[38px] rounded-[8px] bg-[#F4F5FF] flex flex-shrink-0 items-center justify-center text-[#645EFD]">
                                <FiLock size={18} />
                            </div>
                            <div>
                                <p className="text-[15px] tracking-tight font-[500] text-[#262833]">
                                    Password
                                </p>
                                {/* <p className="text-[13px] font-[500] text-[#6C6F80]">
                                    Last changed December 7th, 2025 06:51
                                </p> */}
                            </div>
                        </div>

                        <button
                            onClick={() => setOpenPasswordModal(true)}
                            className="bg-[#262833] text-white px-5 py-3 rounded-[8px] text-[14px] font-[600] w-full sm:w-auto text-center tracking-tight whitespace-nowrap hover:bg-black transition-colors"
                        >
                            Change Password
                        </button>

                        <ChangePasswordModal
                            open={openPasswordModal}
                            onClose={() => setOpenPasswordModal(false)}
                        />
                    </div>
                </div>
            </div>

            {/* 2FA */}
            <div className="bg-white rounded-[10px] p-4 sm:p-6 mt-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-center">
                    <div>
                        <h3 className="text-[16px] font-[600] tracking-tight text-[#262833]">
                            Two-Factor Authentication (2FA)
                        </h3>
                        <p className="text-[13px] font-[500] text-[#6C6F80] tracking-tight">
                            Strengthen your access security by requiring two methods to verify your identity.
                        </p>
                    </div>

                    <div className="border border-[#0000001A] rounded-[10px] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="h-[38px] w-[38px] rounded-[8px] bg-[#F4F5FF] flex items-center flex-shrink-0 justify-center text-[#645EFD]">
                                <FiShield size={18} />
                            </div>
                            <div>
                                <p className="text-[15px] tracking-tight font-[500] text-[#262833]">
                                    Two-Factor Authentication (2FA)
                                </p>
                                <p className="text-[13px] font-[500] text-[#6C6F80]">
                                    Status: {twoFactor ? "Enabled" : "Disabled"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => handleToggle2FA(!twoFactor)}
                                disabled={loadingToggle}
                                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none disabled:opacity-50 ${
                                    twoFactor ? "bg-[#645EFD]" : "bg-gray-200"
                                }`}
                            >
                                <span
                                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                        twoFactor ? "translate-x-5" : "translate-x-0"
                                    }`}
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
