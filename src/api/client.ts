
// import.meta.env is only a vite attribute, didn't know that pretty cool!
const BASE = import.meta.env.VITE_API_BASE_URL ?? "";

// this function handles the fetch request
export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
    const res = await fetch(`${BASE}${path}`, { signal });
    if (!res.ok) {
        throw new Error(`API request failed with status ${res.status} ${res.statusText} for path ${path}`);
    }
    return res.json();
}