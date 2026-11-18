import * as satellite from "satellite.js";

//earth centered coordinates which cesium uses (in meters)
export type EcefPosition = {x: number, y: number, z: number};

export function parseTLE(line1: string, line2: string): satellite.SatRec | null {
    const satrec = satellite.twoline2satrec(line1, line2);
    return satrec.error === 0 ? satrec : null;
}

export function propagateToEcef(satrec: satellite.SatRec, date: Date): EcefPosition | null {
    const result = satellite.propagate(satrec, date);
    const eci = result?.position;
    if(!eci || typeof eci === "boolean") return null;

    const gmst = satellite.gstime(date);
    const ecf = satellite.eciToEcf(eci, gmst);

    //The * 1000 is for converting to m for cesium
    return {x: ecf.x * 1000, y: ecf.y * 1000, z: ecf.z * 1000};
}