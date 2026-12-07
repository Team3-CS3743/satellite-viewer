import { useEffect, useState } from "react";
import { apiGet } from "./client";




// these interfaces describe the shape of the data from the api, they must match
export interface OrbitRow {
    norad_id: number;
    name: string | null;
    time_stamp: number;
    tle1: string;
    tle2: string;
}

interface OrbitsResponse {
    at: string;
    count: number;
    data: OrbitRow[];
}

export interface OrbitsState {
    rows: OrbitRow[];
    status: "ready" | "idle" | "loading" | "error";
    error?: string;
}

export function useOrbits(at: Date, limit?: number): OrbitsState {
    const [state, setState] = useState<OrbitsState>({rows: [], status: "idle"});

    const atKey = at.toISOString();

    useEffect(() => {
        const controller = new AbortController();
        setState((s)=>({...s, status: "loading"}));

        const params = new URLSearchParams({ at : atKey });
        if (limit) params.set("limit", String(limit));

        apiGet<OrbitsResponse>(`/api/orbits?${params}`, controller.signal)
            .then((body) => setState({
                rows: body.data.map((r)=>({...r, norad_id: Number(r.norad_id)})), 
                status: "ready"
            }))
            .catch((err: Error) => {
                if (err.name === "AbortError") return;
                setState({rows: [], status: "error", error: err.message})
        });

        return () => controller.abort();
    }, [atKey, limit]);
    
    return state;
}