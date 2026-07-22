"use client";
import { Suspense, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import UserdetailsHeader from "./components/UserdetailsHeader";
import UserDetailsType from "./components/UserDetailsType";

function UserDetailsContent() {
    const searchParams = useSearchParams();
    const action = searchParams.get("action") || "edit";
    const userId = searchParams.get("id") || null;
    const [loading, setLoading] = useState(false);

    // Shared ref so header's Save button triggers the form's save
    const saveRef = useRef(null);

    const handleHeaderSave = () => {
        if (saveRef.current) saveRef.current();
    };

    return (
        <>
            <UserdetailsHeader
                action={action}
                userId={userId}
                onSave={handleHeaderSave}
                loading={loading}
            />
            <UserDetailsType
                action={action}
                userId={userId}
                saveRef={saveRef}
                loading={loading}
                setLoading={setLoading}
            />
        </>
    );
}

const FormSkeleton = () => (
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
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i}>
                            <div className="h-3 bg-gray-200 rounded w-1/4 mb-2"></div>
                            <div className="h-10 bg-gray-100 rounded-[10px] w-full"></div>
                        </div>
                    ))}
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

const UserDetailsSkeleton = () => (
    <>
        <div className="w-full flex items-center justify-between animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-28"></div>
            <div className="h-10 bg-gray-200 rounded-[10px] w-32"></div>
        </div>
        <FormSkeleton />
    </>
);

export default function UserDetails() {
    return (
        <Suspense fallback={<UserDetailsSkeleton />}>
            <UserDetailsContent />
        </Suspense>
    );
}