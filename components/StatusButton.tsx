"use client";

import { api } from "@/lib/api";
import { ClaimStatus, ClaimUpdateStatusRequest } from "@/types/claimTypes";

export default function StatusButton({
    id,
    reload,
}: {
    id: string;
    reload: () => void;
}) {
    const updateStatus = async () => {
        const payload: ClaimUpdateStatusRequest = {
            claimId: id,
            newStatus: "Processing",
        };

        await api<unknown>(`/claims/${id}/status`, {
            method: "PUT",
            body: JSON.stringify(payload),
        });

        reload();
    };

    return (
        <button
            onClick={updateStatus}
            className="bg-green-600 text-white px-4 py-2 rounded cursor-pointer mt-3"
        >
            Update Status
        </button>
    );
}
