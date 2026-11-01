import { Color, GeoJsonDataSource } from "cesium";
import { useEffect } from "react";
import { useCesium } from "resium";

function CountryBoundries() {

    const {viewer} = useCesium();

    useEffect(()=>{
        if (!viewer) return;

        let dataSource: GeoJsonDataSource | undefined;

        GeoJsonDataSource.load("/data/countries.geojson", {
            stroke: Color.CYAN,
            strokeWidth: 1.0,
            fill: Color.TRANSPARENT,
            clampToGround: false,
        }).then((loaded)=>{
            dataSource = loaded;
            viewer.dataSources.add(dataSource);
        });

        return () => {
            if (dataSource){
                viewer.dataSources.remove(dataSource);
            }
        };



    }, [viewer]);


    return null;
}

export default CountryBoundries;