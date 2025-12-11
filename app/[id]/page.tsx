"use client";

import { use } from "react";
import ClaimDetail from "@/components/ClaimDetail";

export default function ClaimDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);

    return (
        <div className="max-w-xl mx-auto mt-10">
            <ClaimDetail id={id as string} />
        </div>
    );
}
