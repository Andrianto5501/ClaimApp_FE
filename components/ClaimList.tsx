"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Claim, ClaimStatus } from "@/types/claimTypes";
import Link from "next/link";

export default function ClaimList() {
    const [claims, setClaims] = useState<Claim[]>([]);
    const [status, setStatus] = useState<ClaimStatus | "">("");
    const [providerCode, setProviderCode] = useState("");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize] = useState(5);
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
    const [totalItems, setTotalItems] = useState(0);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let mounted = true;

        const fetchClaims = async () => {
            setLoading(true);
            try {
                const query = new URLSearchParams();

                if (status) query.append("status", status);
                if (providerCode) query.append("providerCode", providerCode);
                if (dateFrom) query.append("From", dateFrom + 'T00:00:00.000Z');
                if (dateTo) query.append("To", dateTo + 'T23:59:59.999Z');

                query.append("page", page.toString());
                query.append("pageSize", pageSize.toString());
                query.append("sortBy", sortBy);
                query.append("Descending", sortOrder == 'desc' ? "true" : "false");

                const data = await api<{ items: Claim[]; total: number }>(
                    `/claims?${query.toString()}`
                );
                if (mounted) {
                    setClaims(data.items);
                    setTotalItems(data.total);
                }
            } catch (error) {
                console.error(error);
                if (mounted) {
                    setClaims([]);
                    setTotalItems(0);
                }
            } finally {
                if (mounted) setLoading(false);
            }
        };

        fetchClaims();

        return () => {
            mounted = false;
        };
    }, [status, providerCode, dateFrom, dateTo, page, pageSize, sortBy, sortOrder]);

    const totalPages = Math.ceil(totalItems / pageSize);

    return (
        <div className="max-w-5xl mx-auto mt-10 p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Claims List</h1>
                <Link
                    href="/new"
                    className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
                >
                    Create New Claim
                </Link>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mb-6">
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ClaimStatus | "")}
                    className="border rounded px-3 py-2"
                >
                    <option value="">All Statuses</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Processing">Processing</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                </select>

                <input
                    type="text"
                    placeholder="Provider Code"
                    value={providerCode}
                    onChange={(e) => setProviderCode(e.target.value)}
                    className="border rounded px-3 py-2"
                />

                <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="border rounded px-3 py-2"
                />

                <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="border rounded px-3 py-2"
                />

                {/* Sorting */}
                <div className="flex space-x-2">
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="border rounded px-3 py-2"
                    >
                        <option value="createdAt">Created At</option>
                        <option value="amount">Amount</option>
                        <option value="status">Status</option>
                    </select>

                    <select
                        value={sortOrder}
                        onChange={(e) =>
                            setSortOrder(e.target.value === "asc" ? "asc" : "desc")
                        }
                        className="border rounded px-3 py-2"
                    >
                        <option value="asc">Asc</option>
                        <option value="desc">Desc</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <table className="min-w-full bg-white border border-gray-200 rounded overflow-hidden">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="py-2 px-4 border-b">Provider</th>
                        <th className="py-2 px-4 border-b">Member</th>
                        <th className="py-2 px-4 border-b">Amount</th>
                        <th className="py-2 px-4 border-b">Status</th>
                        <th className="py-2 px-4 border-b">Created At</th>
                        <th className="py-2 px-4 border-b">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={6} className="text-center p-4">
                                Loading...
                            </td>
                        </tr>
                    ) : claims.length === 0 ? (
                        <tr>
                            <td colSpan={6} className="text-center p-4">
                                No claims found.
                            </td>
                        </tr>
                    ) : (
                        claims.map((claim) => (
                            <tr
                                key={claim.id}
                                className="hover:bg-gray-50 cursor-pointer"
                                onClick={() => window.location.href = `/${claim.id}`}
                            >
                                <td className="py-2 px-4 border-b">{claim.providerCode}</td>
                                <td className="py-2 px-4 border-b">{claim.memberId}</td>
                                <td className="py-2 px-4 border-b">{claim.amount.toLocaleString()}</td>
                                <td className="py-2 px-4 border-b">{claim.status}</td>
                                <td className="py-2 px-4 border-b">{new Date(claim.createdAt).toLocaleDateString()}</td>
                                <td className="py-2 px-4 border-b">
                                    <Link
                                        href={`/${claim.id}`}
                                        className="text-blue-600 hover:underline"
                                        onClick={e => e.stopPropagation()}
                                    >
                                        Detail
                                    </Link>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
                <button
                    disabled={page <= 1}
                    onClick={() => setPage(page - 1)}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Previous
                </button>

                <div>
                    Page {page} of {totalPages}
                </div>

                <button
                    disabled={page >= totalPages}
                    onClick={() => setPage(page + 1)}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
