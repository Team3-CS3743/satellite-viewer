import { SingleTileImageryProvider } from "cesium";
import { useMemo } from "react";
import { Viewer, ImageryLayer,} from "resium";
import GlobeLighting from "./GlobeLighting";
import CountryBoundries from "./CountryBoundries";
import ClockSync from "./ClockSync";
//import Satellite from "../satellites/Satellite";
//import Satellites from "../satellites/Satellites";
import SatelliteField from "../satellites/SatelliteField";
import PickSync from "./PickSync";

function GlobeViewer() {

    const dayImageryProvider = useMemo(
        () => SingleTileImageryProvider.fromUrl("/textures/8k_earth_daymap.jpg"), 
        []
    );
    const nightImageryProvider = useMemo(
        () => SingleTileImageryProvider.fromUrl("/textures/8k_earth_nightmap.jpg"),
        []
    );


    return ( <>
        <Viewer 
            full
            animation={false}
            navigationHelpButton={false}
            timeline={false}
            geocoder={false} 
            baseLayer={false}
            baseLayerPicker={false}
            fullscreenButton={false}
            
        >
            <ImageryLayer imageryProvider={dayImageryProvider} 
                dayAlpha={1.0}
                nightAlpha={0.0}
            />
            <ImageryLayer imageryProvider={nightImageryProvider}
                dayAlpha={0.0}
                nightAlpha={1.0}
            />
            <GlobeLighting />
            <CountryBoundries />
            <ClockSync />
            <PickSync />
            <SatelliteField />
            


        </Viewer>
    </> );
}

export default GlobeViewer;