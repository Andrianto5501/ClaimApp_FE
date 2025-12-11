"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Claim } from "@/types/claimTypes";
import StatusButton from "./StatusButton";

export default function ClaimDetail({ id }: { id: string }) {
    const [claim, setClaim] = useState<Claim | null>(null);

    const reload = async () => {
        const data = await api<Claim>(`/claims/${id}`);
        setClaim(data);
    };

    useEffect(() => {
        let mounted = true;

        const fetchData = async () => {
            const data = await api<Claim>(`/claims/${id}`);
            if (mounted) setClaim(data);
        };

        fetchData();

        return () => {
            mounted = false;
        };
    }, [id]);

    if (!claim) return <p>Loading...</p>;

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Claim Detail</h1>
            <p><strong>Provider:</strong> {claim.providerCode}</p>
            <p><strong>Member:</strong> {claim.memberId}</p>
            <p><strong>Amount:</strong> {claim.amount}</p>
            <p><strong>Status:</strong> {claim.status}</p>
            {
                claim.status == 'Submitted' &&
                <StatusButton id={id} reload={reload} />
            }
        </div>
    );
}
