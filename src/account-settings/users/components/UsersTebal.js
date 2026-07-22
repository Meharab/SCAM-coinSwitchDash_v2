"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiEdit } from "react-icons/fi";
import { axiosRequest } from "../../../_config/apiClient";

export default function UsersTebal() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;
        axiosRequest("get", "/user/getSiteUsers")
            .then(res => {
                if (!ignore) {
                    setUsers(res.data || []);
                }
            })
            .catch(err => {
                if (!ignore) {
                    console.error("Fetch site users error:", err);
                    setError(err.message || "Failed to load users");
                }
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => { ignore = true; };
    }, []);

    if (loading) {
        return (
            <div className="bg-[#FFFFFF] rounded-[10px] mt-5 p-4 sm:p-6 font-sans">
                <div className="mx-auto bg-white">
                    <div className="overflow-auto animate-pulse">
                        <table className="w-full overflow-hidden whitespace-nowrap rounded-md">
                            <thead>
                                <tr className="bg-[#EFEFFF] rounded-md px-4 py-3 text-[12px] font-[500] uppercase text-[#6C6F80]">
                                    <th className="font-[500] p-3 text-left">Name</th>
                                    <th className="font-[500] p-3 text-center">Email</th>
                                    <th className="font-[500] p-3 text-center">Role</th>
                                    <th className="font-[500] p-3 text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[1, 2, 3, 4, 5].map((item) => (
                                    <tr key={item} className="border-b border-[#2628331A]">
                                        <td className="py-4 px-4 text-left">
                                            <div className="h-4 bg-gray-200 rounded w-28"></div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="h-4 bg-gray-200 rounded w-48 mx-auto"></div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="h-6 bg-gray-200 rounded-full w-20 mx-auto"></div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="h-5 bg-gray-200 rounded w-5 mx-auto"></div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    }


    if (error) {
        return (
            <div className="bg-white rounded-[10px] mt-5 p-6 font-sans text-center text-red-500 text-[14px]">
                {error}
            </div>
        );
    }

    return (
        <div className="bg-[#FFFFFF] rounded-[10px] mt-5 p-4 sm:p-6 font-sans">
            <div className="mx-auto bg-white">
                <div className="overflow-auto">
                    <table className="w-full overflow-hidden whitespace-nowrap rounded-md">
                        <thead>
                            <tr className="bg-[#EFEFFF] rounded-md px-4 py-3 text-[12px] font-[500] uppercase text-[#6C6F80]">
                                <th className="font-[500] p-3 text-left">Name</th>
                                <th className="font-[500] p-3 text-center">Email</th>
                                <th className="font-[500] p-3 text-center">Role</th>
                                <th className="font-[500] p-3 text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="py-8 text-center text-[#6C6F80] text-[14px]">
                                        No users found. Add your first team member.
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="border-b border-[#2628331A] hover:bg-gray-50 transition"
                                    >
                                        <td className="py-4 px-4 text-[#262833] text-[15px] font-[600] cursor-pointer underline decoration-dotted decoration-gray-400 underline-offset-4">
                                            <Link href={`/account-settings/users/user-details?action=edit&id=${user.id}`}>
                                                {user.firstName} {user.lastName}
                                            </Link>
                                        </td>
                                        <td className="py-4 font-[500] text-center text-[#262833] text-[15px] px-4">
                                            <Link href={`/account-settings/users/user-details?action=edit&id=${user.id}`}>
                                                {user.email}
                                            </Link>
                                        </td>
                                        <td className="py-4 px-4 font-[500] text-center text-[#262833] text-[15px]">
                                            <span className="capitalize text-[13px] bg-[#EFEFFF] text-[#6C6F80] px-3 py-1 rounded-full">
                                                {user.roles?.replace(/_/g, " ") || "—"}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 font-[500] text-center text-[#262833] text-[15px]">
                                            <Link
                                                href={`/account-settings/users/user-details?action=edit&id=${user.id}`}
                                                className="flex justify-center"
                                            >
                                                <FiEdit className="text-[#6C6F80]" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
