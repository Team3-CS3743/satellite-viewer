import {useCallback, useMemo, useState} from "react";
import { SimulationContext, type SimulationSpeed } from "./SimulationContext";
import { clampDate, SIM_START } from "./bounds";

interface Props {
    children: React.ReactNode;
}

function SimulationProvider({children}: Props) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState<SimulationSpeed>(100);
    const [currentTime, setCurrentTime] = useState<Date>(SIM_START);

    const [seekRequest, setSeekRequest] = useState<Date | null>(null);

    const play = useCallback(() => {
        setIsPlaying(true);
    }, []);
    const pause = useCallback(() => {
        setIsPlaying(false)
    }, []);

    const seekTo = useCallback((time: Date) => {
        if (Number.isNaN(time.getTime())) return; //stops crash from typing dates
        const clamped = clampDate(time);
        setSeekRequest(clamped);
        setCurrentTime(clamped);
    }, [])


    const value = useMemo(() => ({
        isPlaying,
        speed,
        currentTime,
        play,
        pause,
        setSpeed,
        seekTo,
        seekRequest,
        clearSeekRequest: () => setSeekRequest(null),
        setCurrentTime,
    }), [isPlaying, speed, currentTime, seekRequest, play, pause, seekTo]);

    return (
        <SimulationContext.Provider value={value}> 
            {children}
        </SimulationContext.Provider>  
    );
}

export default SimulationProvider;