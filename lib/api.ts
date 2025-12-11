export const API_BASE = process.env.NEXT_PUBLIC_API_URL;

export async function api<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${url}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) throw new Error(await res.text());
    return res.json() as Promise<T>;
}
