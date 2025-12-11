"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { ClaimCreateRequest } from "@/types/claimTypes";
import Link from "next/link";

export default function ClaimForm() {
    const [form, setForm] = useState<ClaimCreateRequest>({
        providerCode: "",
        memberId: "",
        amount: 0
    });

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        await api<unknown>("/claims", {
            method: "POST",
            body: JSON.stringify(form),
        });
        alert("Claim submitted");
        setForm({
            providerCode: "",
            memberId: "",
            amount: 0
        })
    };

    return (
        <form onSubmit={submit} className="space-y-4 p-6">
            <input
                className="border p-2 rounded w-full"
                placeholder="Provider"
                value={form.providerCode}
                onChange={(e) => setForm({ ...form, providerCode: e.target.value })}
            />

            <input
                className="border p-2 rounded w-full"
                placeholder="Member"
                value={form.memberId}
                onChange={(e) => setForm({ ...form, memberId: e.target.value })}
            />

            <input
                className="border p-2 rounded w-full"
                type="number"
                value={form.amount}
                onChange={(e) =>
                    setForm({ ...form, amount: Number(e.target.value) })
                }
            />

            <button className="bg-green-600 text-white px-4 py-2 rounded">
                Submit
            </button>
            <Link href={'/'} className="bg-blue-600 text-white px-4 py-2 rounded ms-5">
                Back
            </Link>
        </form>
    );
}
