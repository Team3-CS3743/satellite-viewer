import { useOrbits } from "../api/useOrbits";
import { SIM_START } from "../simulation/bounds";
import Satellite from "./Satellite";



function Satellites() {
    // temporary trying one day ahead
    const DAY_MS = 86_400_000;
    const fetchAt = new Date(SIM_START.getTime() + DAY_MS);

    const {rows, status, error} = useOrbits(fetchAt, 20000);

    return (
        <>
            {rows.map((row) => (
                <Satellite
                    key={row.norad_id}
                    noradId={row.norad_id}
                    name={row.name ?? String(row.norad_id)}
                    line1={row.tle1}
                    line2={row.tle2}
                />
            ))}
        </>
    );


}

export default Satellites;