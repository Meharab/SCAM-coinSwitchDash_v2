"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import ChooseImg from "../../../_components/chooseimgmodal/page";
import RecentImageModal from "../../../_components/chooseimgmodal/RecentImageModal";
import { IoIosArrowDown } from "react-icons/io";
import SocialProfile from "./SocialProfile";
import ContactInformation from "./ContactInformation";
import APICredentials from "./APICredentials";

// API helpers and Toast utilities
import { axiosRequest, uploadFiles } from "../../../_config/apiClient"; // uploadFiles import kar liya
import { Toaster } from "react-hot-toast";
import { showSuccess, showError } from "../../../_config/toastUtil";

export default function DetailsStart() {
    const fileInputRef = useRef(null);
    const dropdownRef = useRef(null);

    // --- UI State ---
    const [showOptions, setShowOptions] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [showRecentModal, setShowRecentModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [imageUploading, setImageUploading] = useState(false); // Image upload state

    // --- Form Data State ---
    const [formData, setFormData] = useState({
        id: "",
        firstName: "",
        lastName: "",
        email: "",
        number: "",
        timeZone: "",
        password: "", 
        image: "",
    });

    // --- Fetch User Profile on Mount ---
    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                setIsFetching(true);
                const response = await axiosRequest("get", "/user/getProfile");
                const profileData = response?.data?.data || response?.data;

                if (profileData) {
                    setFormData((prev) => ({
                        ...prev,
                        id: profileData.id || "",
                        firstName: profileData.firstName || "",
                        lastName: profileData.lastName || "",
                        email: profileData.email || "",
                        number: profileData.number || prev.number,
                        timeZone: profileData.timeZone || prev.timeZone,
                        image: profileData.image || prev.image,
                    }));

                    if (profileData.image) {
                        setImagePreview(profileData.image);
                    }
                }
            } catch (error) {
                console.error("Error fetching user profile:", error);
            } finally {
                setIsFetching(false);
            }
        };

        fetchUserProfile();
    }, []);

    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // --- Image Upload Logic via API ---
    const uploadSelectedFile = async (file) => {
        if (!file) return;

        try {
            setImageUploading(true);

            const { data, error, message } = await uploadFiles({
                files: [file],
                endpoint: "/uploadImage",
                fieldName: "file",
            });

            if (error) {
                console.log("upload error::", error);
                showError(message || "Failed to upload image.");
                return;
            }

            if (error === false && data) {
                const newImageUrl = data.imageUrl;
                setImagePreview(newImageUrl);
                setFormData((prev) => ({ ...prev, image: newImageUrl }));
                showSuccess("Image uploaded successfully!");
            }
        } catch (error) {
            console.log("upload error:::", error);
            showError("An unexpected error occurred during upload.");
        } finally {
            setImageUploading(false);
        }
    };

    // Hidden input file change
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            uploadSelectedFile(file);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setShowOptions(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // --- Submit to API ---
    const handleSaveUser = async () => {
        setIsLoading(true);
        try {
            const payload = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                number: Number(formData.number) || undefined,
                timeZone: formData.timeZone,
                password: formData.password || "",
                image: formData.image || null,
            };

            const response = await axiosRequest("post", "/user/saveNewUser", payload);

            if (response?.success || response?.data?.success) {
                showSuccess(response?.message || response?.data?.message || "User profile saved successfully!");
                setFormData(prev => ({ ...prev, password: "" }));
            } else {
                showError(response?.message || response?.data?.message || "Unknown error occurred.");
            }
        } catch (error) {
            const errorMessage = error?.response?.data?.message || error?.message || "Something went wrong while saving.";
            showError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-[8px] p-4 sm:p-6 mt-5 relative">
    <Toaster position="top-right" /> 
            <div className="border border-[#E6E6EB] rounded-[10px] p-4 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* LEFT */}
                    <div>
                        <h3 className="text-[16px] font-[600] text-[#262833] mb-1">
                            Details
                        </h3>
                        <p className="text-[13px] text-[#6C6F80] font-[500] tracking-tight leading-relaxed mb-3">
                            Edit your account information, here.
                        </p>
                    </div>

                    {/* RIGHT */}
                    <div className="border border-[#E6E6EB] rounded-[10px] p-4 sm:p-6">
                        <div className="space-y-6">

                            {/* First Name */}
                            <div>
                                <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder={isFetching ? "Loading..." : ""}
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
                                    placeholder={isFetching ? "Loading..." : ""}
                                    className="w-full border border-[#0000001A] rounded-[10px] px-3 py-2 text-[14px] focus:outline-none"
                                />
                            </div>

                            {/* Account ID */}
                            <div>
                                <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                    Account ID
                                </label>
                                <input
                                    type="text"
                                    disabled
                                    value={isFetching ? "Loading..." : formData.id || "N/A"}
                                    className="w-full bg-[#F3F4F6] border border-[#E6E6EB] rounded-[8px] px-3 py-2 text-[14px] text-[#9CA3AF]"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    disabled
                                    value={isFetching ? "Loading..." : formData.email}
                                    className="w-full bg-[#F3F4F6] border border-[#E6E6EB] rounded-[8px] px-3 py-2 text-[14px] text-[#9CA3AF]"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-[14px] font-[500] tracking-tight uppercase text-[#6C6F80] mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter to update (Min 6 characters)"
                                    className="w-full border border-[#E6E6EB] rounded-[8px] px-3 py-2 text-[14px] focus:outline-none"
                                />
                            </div>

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
                                    className="w-full border border-[#E6E6EB] rounded-[8px] px-3 py-2 text-[14px] focus:outline-none"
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
                                    <option value="International Date Line West">(GMT-12:00) International Date Line West</option>
                                    <option value="American Samoa">(GMT-11:00) American Samoa</option>
                                    <option value="Midway Island">(GMT-11:00) Midway Island</option>
                                    <option value="Hawaii">(GMT-10:00) Hawaii</option>
                                    <option value="America/Anchorage">(GMT-9:00) America/Anchorage</option>
                                    <option value="Alaska">(GMT-9:00) Alaska</option>
                                    <option value="America/Los_Angeles">(GMT-8:00) America/Los_Angeles</option>
                                </select>
                            </div>

                            {/* Image Upload Area */}
                            <div className="border w-full border-[#645EFD] border-dashed rounded-[12px] p-4 text-center">
                                {/* Hidden File Input */}
                                <input
                                    type="file"
                                    accept=".jpg,.png"
                                    className="hidden"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                />

                                <div ref={dropdownRef} className="relative inline-block">
                                    <button
                                        type="button"
                                        disabled={imageUploading}
                                        onClick={() => setShowOptions(!showOptions)}
                                        className={`px-4 py-2 border flex mx-auto gap-2 items-center border-[#26283333] rounded-[10px] text-[15px] font-[600] text-[#262833] transition-all ${
                                            imageUploading ? "opacity-70 cursor-not-allowed bg-gray-50" : "hover:bg-gray-50"
                                        }`}
                                    >
                                        {imageUploading ? "Uploading..." : "Choose Image"} {!imageUploading && <IoIosArrowDown />}
                                    </button>

                                    {showOptions && !imageUploading && (
                                        <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-20">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setShowOptions(false);
                                                    setShowUploadModal(true);
                                                }}
                                                className="w-full px-4 py-3 text-left text-sm hover:bg-gray-100 rounded-t-xl"
                                            >
                                                Upload an Image
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setShowOptions(false);
                                                    setShowRecentModal(true);
                                                }}
                                                className="w-full px-4 py-3 text-left text-sm hover:bg-gray-100 rounded-b-xl"
                                            >
                                                Select a Recent Image
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {!imagePreview && !imageUploading && (
                                    <>
                                        <p className="text-xs text-[#6C6F80] mt-2">
                                            Please use .jpg or .png with non-transparent background.
                                        </p>
                                        <p className="text-xs text-[#6C6F80] mt-1">
                                            Recommended dimensions of 1280x720
                                        </p>
                                    </>
                                )}

                                <div>
                                    {/* Image Preview */}
                                    {imagePreview && (
                                        <Image
                                            src={imagePreview}
                                            alt="Preview"
                                            width={400}
                                            height={200}
                                            className={`rounded-md max-h-48 mt-2 w-full h-full object-cover transition-opacity ${imageUploading ? "opacity-50" : "opacity-100"}`}
                                            unoptimized
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <SocialProfile />
            <ContactInformation />
            <APICredentials />

            <div className="mt-8 flex justify-end">
                <button
                    onClick={handleSaveUser}
                    disabled={isLoading || imageUploading}
                    className="bg-[#262833] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer text-white px-8 py-3 rounded-xl text-[15px] font-[600] transition-all shadow-lg hover:bg-black"
                >
                    {isLoading ? "Saving..." : "Save Changes"}
                </button>
            </div>

            <>
                <ChooseImg
                    isOpen={showUploadModal}
                    onClose={() => setShowUploadModal(false)}
                    onSelectFile={(file) => {
                        setShowUploadModal(false);
                        if (file) {
                            uploadSelectedFile(file);
                        }
                    }}
                />

                <RecentImageModal
                    isOpen={showRecentModal}
                    onClose={() => setShowRecentModal(false)}
                    onSelect={(imgUrl) => {
                        setImagePreview(imgUrl);
                        setFormData((prev) => ({ ...prev, image: imgUrl }));
                        setShowRecentModal(false);
                    }}
                />
            </>
        </div>
    );
}