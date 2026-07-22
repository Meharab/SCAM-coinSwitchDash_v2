"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { axiosRequest } from "../../../../_config/apiClient";
import { showSuccess, showError } from "../../../../_config/toastUtil";
import { Toaster } from "react-hot-toast";
import moment from "moment-timezone";

const timezoneOptions = moment.tz.names().map((tz) => ({
    value: tz,
    label: `(UTC${moment.tz(tz).format("Z")}) ${tz.replace(/_/g, " ")}`,
}));

const ROLES = [
    {
        value: "ADMINISTRATOR",
        label: "Administrator",
        desc: "Administrators have the same permission as owners, with the exception of Payments",
    },
    {
        value: "ASSISTANT",
        label: "Assistant",
        desc: "Assistants are able to delete and modify site content, but cannot see financial report data",
    },
    {
        value: "SUPPORT_SPECIALIST",
        label: "Support Specialist",
        desc: "Support Specialists can moderate comments and manage people",
    },
];

const initialState = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    number: "",
    timeZone: "",
    roles: "ADMINISTRATOR",
};

export default function UserDetailsType({ action, userId, saveRef, loading, setLoading }) {
    const router = useRouter();
    const isCreate = action === "create";

    const [formData, setFormData] = useState(initialState);
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const formDataRef = useRef(formData);
    useEffect(() => { formDataRef.current = formData; }, [formData]);
    const [fetching, setFetching] = useState(!isCreate && !!userId);

    // Fetch user data if editing
    useEffect(() => {
        if (isCreate || !userId) {
            return;
        }

        let ignore = false;
        axiosRequest("get", `/user/getSiteUsers`)
            .then(res => {
                if (!ignore && res.data) {
                    // Find the user by ID from the list
                    const found = res.data.find(u => String(u.id) === String(userId));
                    if (found) {
                        setFormData({
                            firstName: found.firstName || "",
                            lastName: found.lastName || "",
                            email: found.email || "",
                            number: found.number || "",
                            timeZone: found.timeZone || "",
                            roles: found.roles || "ADMINISTRATOR",
                        });
                    }
                }
            })
            .catch(err => {
                if (!ignore) console.error("Fetch user error:", err);
            })
            .finally(() => {
                if (!ignore) setFetching(false);
            });

        return () => { ignore = true; };
    }, [isCreate, userId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        if (!formData.firstName || !formData.email) {
            showError("First name and email are required");
            return;
        }

        if (isCreate) {
            if (!formData.password || formData.password.length < 6) {
                showError("Password must be at least 6 characters");
                return;
            }
            if (formData.password !== confirmPassword) {
                showError("Passwords do not match");
                return;
            }
        }


        setLoading(true);
        try {
            let res;
            if (isCreate) {
                // POST /user/saveNewUser — creates user under current siteId (via x-site-id header)
                res = await axiosRequest("post", "/user/saveNewUser", {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    password: formData.password || undefined,
                    number: formData.number,
                    timeZone: formData.timeZone || undefined,
                    roles: formData.roles,
                });
            } else {
                // Update user by id
                res = await axiosRequest("put", `/user/updateUser/${userId}`, {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    number: formData.number,
                    timeZone: formData.timeZone || undefined,
                    roles: formData.roles,
                });
            }

            if (res.success) {
                showSuccess(isCreate ? "User created successfully!" : "User updated successfully!");
                router.push("/account-settings/users");
            }
        } catch (error) {
            showError(error.message || "Failed to save");
        } finally {
            setLoading(false);
        }
    };

    // Register handleSave to saveRef so header button can trigger it
    useEffect(() => {
        if (saveRef) saveRef.current = handleSave;
    });

    if (fetching) {
        return (
            <div className="bg-white rounded-[8px] p-4 sm:p-6 mt-5 animate-pulse">
                {/* ── USER DETAILS SKELETON ── */}
                <div className="border border-[#E6E6EB] rounded-[10px] p-4 sm:p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* LEFT */}
                        <div>
                            <div className="h-5 bg-gray-200 rounded w-1/3 mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-2/3 mb-1"></div>
                            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                        </div>

                        {/* RIGHT */}
                        <div className="border border-[#E6E6EB] rounded-[10px] p-4 sm:p-6 space-y-5">
                            {/* Field 1 */}
                            <div>
                                <div className="h-3 bg-gray-200 rounded w-1/4 mb-2"></div>
                                <div className="h-10 bg-gray-100 rounded-[10px] w-full"></div>
                            </div>
                            {/* Field 2 */}
                            <div>
                                <div className="h-3 bg-gray-200 rounded w-1/4 mb-2"></div>
                                <div className="h-10 bg-gray-100 rounded-[10px] w-full"></div>
                            </div>
                            {/* Field 3 */}
                            <div>
                                <div className="h-3 bg-gray-200 rounded w-1/4 mb-2"></div>
                                <div className="h-10 bg-gray-100 rounded-[10px] w-full"></div>
                            </div>
                            {/* Field 4 */}
                            <div>
                                <div className="h-3 bg-gray-200 rounded w-1/4 mb-2"></div>
                                <div className="h-10 bg-gray-100 rounded-[10px] w-full"></div>
                            </div>
                            {/* Field 5 */}
                            <div>
                                <div className="h-3 bg-gray-200 rounded w-1/4 mb-2"></div>
                                <div className="h-10 bg-gray-100 rounded-[10px] w-full"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── ROLE SECTION SKELETON ── */}
                <div className="border border-[#E6E6EB] rounded-[10px] p-4 mt-5 sm:p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <div className="h-5 bg-gray-200 rounded w-1/4 mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                        </div>

                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="border border-[#0000001A] rounded-[10px] p-4 flex gap-3">
                                    <div className="w-4 h-4 bg-gray-200 rounded-full flex-shrink-0"></div>
                                    <div className="w-full space-y-2">
                                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                        <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── SAVE BUTTON SKELETON ── */}
                <div className="mt-5 flex justify-end">
                    <div className="h-10 bg-gray-200 rounded-[10px] w-32"></div>
                </div>
            </div>
        );
    }


    return (
        <div className="bg-white rounded-[8px] p-4 sm:p-6 mt-5">
            <Toaster />

            {/* ── USER DETAILS FORM ── */}
            <div className="border border-[#E6E6EB] rounded-[10px] p-4 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* LEFT */}
                    <div>
                        <h3 className="text-[16px] font-[600] text-[#262833] mb-1">User Details</h3>
                        <p className="text-[13px] text-[#6C6F80] font-[500] tracking-tight leading-relaxed mb-3">
                            Users can help run your sites with you.
                        </p>
                    </div>

                    {/* RIGHT */}
                    <div className="border border-[#E6E6EB] rounded-[10px] p-4 sm:p-6">
                        <div className="space-y-5">

                            {/* First Name */}
                            <div>
                                <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                    First Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full border border-[#0000001A] rounded-[10px] px-3 py-2 text-[14px] focus:outline-none"
                                />
                            </div>

                            {/* Last Name */}
                            <div>
                                <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full border border-[#0000001A] rounded-[10px] px-3 py-2 text-[14px] focus:outline-none"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                    Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={!isCreate}
                                    className={`w-full border border-[#E6E6EB] rounded-[8px] px-3 py-2 text-[14px] ${!isCreate ? "bg-gray-50 text-gray-400 cursor-not-allowed" : ""}`}
                                />
                            </div>

                            {/* Password + Confirm — only on create */}
                            {isCreate && (
                                <>
                                    {/* Password */}
                                    <div>
                                        <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                            Password <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                placeholder="Min 6 characters"
                                                className="w-full border border-[#E6E6EB] rounded-[8px] px-3 py-2 pr-10 text-[14px] focus:outline-none"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(p => !p)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6C6F80] hover:text-[#262833]"
                                            >
                                                {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Confirm Password */}
                                    <div>
                                        <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                            Confirm Password <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showConfirm ? "text" : "password"}
                                                value={confirmPassword}
                                                onChange={e => setConfirmPassword(e.target.value)}
                                                placeholder="Re-enter password"
                                                className={`w-full border rounded-[8px] px-3 py-2 pr-10 text-[14px] focus:outline-none ${confirmPassword && confirmPassword !== formData.password
                                                        ? "border-red-400 bg-red-50"
                                                        : "border-[#E6E6EB]"
                                                    }`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowConfirm(p => !p)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6C6F80] hover:text-[#262833]"
                                            >
                                                {showConfirm ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                                            </button>
                                        </div>
                                        {confirmPassword && confirmPassword !== formData.password && (
                                            <p className="text-red-500 text-[12px] mt-1">Passwords do not match</p>
                                        )}
                                    </div>
                                </>
                            )}

                            {/* Phone */}
                            <div>
                                <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="number"
                                    value={formData.number}
                                    onChange={handleChange}
                                    className="w-full border border-[#E6E6EB] rounded-[8px] px-3 py-2 text-[14px]"
                                />
                            </div>

                            {/* Time Zone */}
                            <div>
                                <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                    Time Zone
                                </label>
                                <select
                                    name="timeZone"
                                    value={formData.timeZone}
                                    onChange={handleChange}
                                    className="w-full font-[500] outline-none border border-[#E6E6EB] rounded-[8px] px-3 py-2 text-[14px]"
                                >
                                    <option value="">(None Specified)</option>
                                    {timezoneOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {!isCreate && (
                                <button className="border border-[#26283333] text-[#262833] text-[15px] font-[600] px-6 py-2 rounded-[10px] hover:text-white hover:bg-black transition">
                                    Reset password
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── ROLE SECTION ── */}
            <div className="border border-[#E6E6EB] rounded-[10px] p-4 mt-5 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-[16px] font-[600] text-[#262833] mb-1">Role</h3>
                        <p className="text-[13px] text-[#6C6F80] font-[500] tracking-tight leading-relaxed mb-3">
                            Role controls how much access the user has.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {ROLES.map((role) => (
                            <div
                                key={role.value}
                                onClick={() => setFormData(prev => ({ ...prev, roles: role.value }))}
                                className={`border rounded-[10px] p-4 cursor-pointer transition ${formData.roles === role.value ? "border-[#6366F1] bg-[#f5f5ff]" : "border-[#0000001A]"}`}
                            >
                                <div className="flex gap-3">
                                    <input
                                        type="radio"
                                        checked={formData.roles === role.value}
                                        readOnly
                                        className="mt-1 w-4 h-4 flex-shrink-0 accent-[#6366F1]"
                                    />
                                    <div>
                                        <p className="text-[14px] font-[500] text-[#262833] mb-1">{role.label}</p>
                                        <p className="text-[12px] font-[500] text-[#6C6F80]">{role.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── SAVE BUTTON ── */}
            <div className="mt-5 flex justify-end">
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="bg-[#262833] text-white text-[15px] font-[600] px-8 py-2.5 rounded-[10px] hover:opacity-90 transition disabled:opacity-60"
                >
                    {loading ? "Saving..." : isCreate ? "Create User" : "Save Changes"}
                </button>
            </div>
        </div>
    );
}
