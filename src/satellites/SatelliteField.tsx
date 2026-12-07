import { useCesium } from "resium";
import { SIM_START } from "../simulation/bounds";
import { Cartesian3, Color, JulianDate, PointPrimitiveCollection } from "cesium";
import { useEffect, useMemo, useRef } from "react";
import { useOrbits } from "../api/useOrbits";
import { parseTLE, propagateToEcef } from "../propagate";
import { useSimulation } from "../simulation/useSimulation";
import { useSelection } from "../selection/useSelection";



const DAY_MS = 86_400_000;
const DEFAULT_COLOR = Color.fromCssColorString("#f2b84b")
const HOVER_COLOR = Color.fromCssColorString("#38d3e7")
const SELECTED_COLOR = Color.WHITE;

function SatelliteField (){
    const {hoveredId, selectedId} = useSelection();

    const hoveredRef = useRef<number | null>(null);
    const selectedRef = useRef<number | null>(null);
    useEffect(() => {hoveredRef.current = hoveredId}, [hoveredId]);
    useEffect(() => {selectedRef.current = selectedId}, [selectedId]);


    const {viewer} = useCesium();
    const {currentTime} = useSimulation();

    // every simulation day get new tles
    const dayIndex = Math.floor(currentTime.getTime() / DAY_MS);
    const fetchAt = useMemo(() => (
        new Date((dayIndex + 1) * DAY_MS)
    ), [dayIndex]);

    const {rows} = useOrbits(fetchAt, 20000); // 20000 sat limit for now TODO clean this up later

    useEffect(()=>{
        // exits if viewer is still loading or no data is here yet
        if(!viewer || rows.length === 0) return;
        
        const satrecs = rows.map((r) => parseTLE(r.tle1, r.tle2));

        const points = new PointPrimitiveCollection();
        rows.forEach((r, i) => {
            points.add({
                id: r.norad_id,
                pixelSize: 3,
                color: DEFAULT_COLOR,
                show: satrecs[i] !== null,
                position: Cartesian3.ZERO
            });
        });
        viewer.scene.primitives.add(points);

        // update points before each frame
        const scratchPoint = new Cartesian3();
        const removeListener = viewer.scene.preUpdate.addEventListener((_scene, time: JulianDate) => {
            const date = JulianDate.toDate(time);
            for(let i = 0; i < rows.length; i++){
                const satrec = satrecs[i];
                if(!satrec) continue;
                const point = points.get(i);
                const p = propagateToEcef(satrec, date);
                if (!p) {
                    point.show = false;
                    continue;
                }
                point.show = true;
                point.position = Cartesian3.fromElements(p.x, p.y, p.z, scratchPoint);

                const id = rows[i].norad_id;
                if(id === selectedRef.current){
                    point.color = SELECTED_COLOR;
                    point.pixelSize = 9;
                }else if(id === hoveredRef.current){
                    point.color = HOVER_COLOR;
                    point.pixelSize = 6;
                }else {
                    point.color = DEFAULT_COLOR;
                    point.pixelSize = 3;
                }
            }
        });

        return () => {
            removeListener();
            viewer.scene.primitives.remove(points);
        }


    }, [viewer, rows]);
    
    return null;
}

export default SatelliteField;