export type ClaimStatus = "Submitted" | "Processing" | "Approved";

export interface ClaimHistory {
    id: string;
    claimId: string;
    OldStatus: ClaimStatus;
    NewStatus: ClaimStatus;
    changedAt: string;
}

export interface Claim {
    id: string;
    providerCode: string;
    memberId: string;
    amount: number;
    status: ClaimStatus;
    createdAt: string;
    updatedAt: string;
    histories: ClaimHistory[];
}

export interface ClaimCreateRequest {
    providerCode: string;
    memberId: string;
    amount: number;
}

export interface ClaimUpdateStatusRequest {
    claimId: string;
    newStatus: ClaimStatus;
}
