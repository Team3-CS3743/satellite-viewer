import { useEffect } from "react";
import { useCesium } from "resium";

function GlobeLighting() {
    const {viewer} = useCesium();

    useEffect(() => {
        if (!viewer) return;

        viewer.scene.globe.enableLighting = true;
    }, [viewer]);




    return null;
}

export default GlobeLighting;