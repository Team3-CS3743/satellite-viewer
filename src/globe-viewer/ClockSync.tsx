import { useCesium } from "resium";
import { useSimulation } from "../simulation/useSimulation";
import { useEffect } from "react";
import { ClockRange, JulianDate } from "cesium";
import { SIM_END, SIM_START } from "../simulation/bounds";

function ClockSync() {
    const {viewer} = useCesium();
    const {isPlaying, speed, seekRequest, clearSeekRequest, setCurrentTime, pause} = useSimulation();

    //control play and pause
    useEffect(() => {
        if (!viewer) return;
        viewer.clock.shouldAnimate = isPlaying;
    }, [viewer, isPlaying]);

    //control speed
    useEffect(() => {
        if (!viewer) return;
        viewer.clock.multiplier = speed;
    }, [viewer, speed]);

    //set time and date
    useEffect(() => {
        if(!viewer || !seekRequest) return;
        viewer.clock.currentTime = JulianDate.fromDate(seekRequest);
        clearSeekRequest();
    }, [viewer, seekRequest, clearSeekRequest]);

    useEffect(()=>{
        if(!viewer) return;
        let lastSectond = -1;
        const remove = viewer.clock.onTick.addEventListener((clock) => {
            const date = JulianDate.toDate(clock.currentTime);
            const second = Math.floor(date.getTime() / 1000);
            if (second !== lastSectond) {
                lastSectond = second;
                setCurrentTime(date);
            }
        });
        return remove;
    }, [viewer, setCurrentTime]);

    //set bounds of simulation
    useEffect(()=>{
        if(!viewer) return;
        const clock = viewer.clock;
        clock.startTime = JulianDate.fromDate(SIM_START);
        clock.stopTime = JulianDate.fromDate(SIM_END);
        clock.currentTime = JulianDate.fromDate(SIM_START);
        clock.clockRange = ClockRange.CLAMPED;
    }, [viewer]);

    //pause simulation when bound is reached
    useEffect(()=>{
        if(!viewer) return;
        return viewer.clock.onStop.addEventListener(()=> pause());
    }, [viewer, pause]);

    return null;
}

export default ClockSync;