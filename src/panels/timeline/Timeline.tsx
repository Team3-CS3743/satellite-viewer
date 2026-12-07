import styles from "./Timeline.module.css";
import { useSimulation } from "../../simulation/useSimulation";
import type { SimulationSpeed } from "../../simulation/SimulationContext";
import { SIM_END, SIM_START } from "../../simulation/bounds";

const SPEEDS: SimulationSpeed[] = [ -1000, -100, -10, -1, 1, 10, 100, 1000 ];
const REVERSE = SPEEDS.filter((s) => s < 0); 
const FORWARD = SPEEDS.filter((s) => s > 0);


function Timeline() {
    const { isPlaying, speed, setSpeed, currentTime, play, pause, seekTo } = useSimulation();
    const iso = currentTime.toISOString();
    const dateValue = iso.slice(0, 10);
    const timeValue = iso.slice(11, 19);

    const minDate = SIM_START.toISOString().slice(0, 10);
    const maxDate = SIM_END.toISOString().slice(0, 10);

    //convert date from the date and time pickers
    function toUtcDate(date: string, time: string): Date {
        return new Date(`${date}T${time || "00:00:00"}Z`);
    }

    return (
        <div className={`panel row ${styles.timeline}`}>
            <div>
                <input 
                    type="date" 
                    min={minDate} 
                    max={maxDate}
                    value={dateValue}
                    onChange={(e)=> seekTo(toUtcDate(e.target.value, timeValue))}
                />
                <input 
                    type="time" 
                    step="1" 
                    value={timeValue}
                    onChange={(e)=> seekTo(toUtcDate(dateValue, e.target.value))}
                />
            </div>
            <div className={styles.slider}>
                <input 
                    type="range" 
                    min={SIM_START.getTime()}
                    max={SIM_END.getTime()}
                    step={60_000}
                    value={currentTime.getTime()}
                    onChange={(e)=> seekTo(new Date(Number(e.target.value)))}
                />
            </div>
            <div className="row">
                <div>
                    {speed}
                </div>
                <div className="row">
                    {REVERSE.map((s) => (
                    <button
                        key={s}
                        className=""
                        aria-pressed={speed === s}
                        onClick={() => setSpeed(s)}
                        title={`${s}x`}
                    >
                        {`${s}x`}
                    </button>))}
                </div>
                
                <button onClick={isPlaying ? pause : play}>
                    {isPlaying ? "❚❚" : "▶"}
                </button>
                <div className="row">
                    {FORWARD.map((s) => (
                    <button
                        key={s}
                        className=""
                        aria-pressed={speed === s}
                        onClick={() => setSpeed(s)}
                        title={`${s}x`}
                    >
                        {`${s}x`}
                    </button>))}
                </div>

            </div>
            
        </div>
    );
}

export default Timeline;