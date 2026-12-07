import { useMemo } from "react";
import { Entity, LabelGraphics, PointGraphics } from "resium";
import { parseTLE, propagateToEcef } from "../propagate";
import { CallbackPositionProperty, Cartesian2, Cartesian3, Color, JulianDate } from "cesium";


interface Props {
    name: string;
    noradId: number;
    line1: string;
    line2: string;
}


function Satellite({name, noradId, line1, line2}: Props){

    const satrec = useMemo(() => parseTLE(line1, line2), [line1, line2]);

    const position = useMemo(() => {
        if(!satrec) return undefined;
        return new CallbackPositionProperty((time, result) => {
            if(!time) return undefined;
            const p = propagateToEcef(satrec, JulianDate.toDate(time));
            if(!p) return undefined;
            return Cartesian3.fromElements(p.x, p.y, p.z, result);
        },false);

    },[satrec]);

    if (!position) return null;

    return (
        <Entity id={String(noradId)} name={name} position={position}>
            <PointGraphics pixelSize={5} color={Color.fromCssColorString("#f2b84b")}/>
            {/**<LabelGraphics 
                text={name}
                font="12px monospace"
                pixelOffset={new Cartesian2(0, -16)}
                fillColor={Color.WHITE}
            />**/}

        </Entity>
    );
}

export default Satellite;