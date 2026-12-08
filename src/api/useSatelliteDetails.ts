import { useEffect, useState } from "react";
import { apiGet } from "./client";


export interface SatelliteDetails {
    norad_id: number | string;
    satcat_id: string;
    payload_name: string | null;
    sat_type: string | null;
    piece: string | null;
    op_orbit: string | null;
    status: string | null;
    ldate: string | null;
    ddate: string | null;
    owner: string | null;
    country: string | null;
    country_full: string | null;
    launch_date: string | null;
    site: string | null;
    site_full: string | null;
    location_name: string | null;
    longitude: string | null;
    latitude: string | null;
}

interface DetailsState {
    details: SatelliteDetails | null;
    status: "ready" | "idle" | "loading" | "error";
    error?: string;
}

export function useSatelliteDetails(noradId: number | null): DetailsState {
    const [state, setState] = useState<DetailsState>({details: null, status: "idle"});

    useEffect(() => {
        if (noradId === null){
            setState({details: null, status: "idle"});
            return;
        }

        const controller = new AbortController();
        setState({details: null, status: "loading"});

        apiGet<SatelliteDetails>(`/api/satellite/?norad_id=${noradId}`, controller.signal)
            .then((body)=> setState({details: body, status: "ready"}))
            .catch((err: Error) => {
                if(err.name === "AbortError") return;
                setState({details: null, status: "error", error: err.message});
            });

            return () => controller.abort();
    }, [noradId]);

    return state;
}