"use client";

import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import Link from "next/link";
import { axiosRequest } from "../../../_config/apiClient";
import { showSuccess, showError } from "../../../_config/toastUtil";

export default function ChangePasswordModal({ open, onClose }) {
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showVerify, setShowVerify] = useState(false);

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [verifyPassword, setVerifyPassword] = useState("");
    const [loading, setLoading] = useState(false);

    if (!open) return null;

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        
        if (!currentPassword) {
            showError("Please enter your current password");
            return;
        }

        if (!newPassword) {
            showError("Please enter a new password");
            return;
        }

        if (newPassword.length < 6) {
            showError("New password must be at least 6 characters");
            return;
        }

        if (newPassword !== verifyPassword) {
            showError("New passwords do not match");
            return;
        }

        try {
            setLoading(true);
            const payload = {
                currentPassword,
                newPassword
            };

            const response = await axiosRequest("post", "/user/change-password", payload);

            if (response?.success || response?.data?.success) {
                showSuccess(response?.message || "Password updated successfully!");
                // Clear fields
                setCurrentPassword("");
                setNewPassword("");
                setVerifyPassword("");
                onClose(); // Close modal
            } else {
                showError(response?.message || "Failed to update password.");
            }
        } catch (error) {
            console.error("Change password error:", error);
            const errMsg = error?.message || error?.response?.data?.message || "Error changing password.";
            showError(errMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div className=" overflow-hidden bg-white w-full max-w-[638px] rounded-[20px] md:rounded-[30px]">
                <div className="max-h-[85vh] overflow-auto p-6 relative">
                    {/* Close */}
                    <button
                        onClick={onClose}
                        className="absolute cursor-pointer top-6 right-6 p-1.5 rounded-[7px] border border-gray-300 text-[#262833] hover:bg-gray-50 transition-all"
                    >
                        <IoClose className="text-[20px] text-[#262833]" />
                    </button>

                    <div className="">
                        {/* Header */}
                        <h2 className="text-[20px] font-[500] tracking-tight text-[#262833] ">
                            Change Password
                        </h2>
                        <p className="text-[14px] font-[500] leading-[18px] text-[#6C6F80] mt-1 ">
                            Keep Your Account Secure By Changing Your Password At Least Every 120 Days
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handlePasswordSubmit} className="space-y-5 mt-7">
                        {/* Current Password */}
                        <div>
                            <label className="block text-[14px] font-[500] tracking-tight text-[#6C6F80] uppercase mb-2">
                                Current Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showCurrent ? "text" : "password"}
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    className="w-full h-[46px] rounded-[10px] border border-[#E6E6EB] px-4 pr-11 text-[14px] text-[#262833] focus:outline-none focus:border-[#645EFD]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowCurrent(!showCurrent)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6C6F80]"
                                >
                                    {showCurrent ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* New Password */}
                        <div>
                            <label className="block text-[14px] font-[500] tracking-tight text-[#6C6F80] uppercase mb-2">
                                New Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showNew ? "text" : "password"}
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full h-[46px] rounded-[10px] border border-[#E6E6EB] px-4 pr-11 text-[14px] text-[#262833] focus:outline-none focus:border-[#645EFD]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowNew(!showNew)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6C6F80]"
                                >
                                    {showNew ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Verify Password */}
                        <div>
                            <label className="block text-[14px] font-[500] tracking-tight text-[#6C6F80] uppercase mb-2">
                                Verify Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showVerify ? "text" : "password"}
                                    value={verifyPassword}
                                    onChange={(e) => setVerifyPassword(e.target.value)}
                                    className="w-full h-[46px] rounded-[10px] border border-[#E6E6EB] px-4 pr-11 text-[14px] text-[#262833] focus:outline-none focus:border-[#645EFD]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowVerify(!showVerify)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6C6F80]"
                                >
                                    {showVerify ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Forgot */}
                        <div className="text-right">
                            <Link href="/auth/forgot-password" className="text-[#645EFD] text-[13px] uppercase font-[600] tracking-tight hover:underline">
                                FORGOT PASSWORD?
                            </Link>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-[46px] md:mx-auto block md:w-[199px] bg-[#262833] text-white rounded-[10px] text-[15px] font-[600] tracking-tight disabled:opacity-50"
                        >
                            {loading ? "Saving..." : "Change password"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
