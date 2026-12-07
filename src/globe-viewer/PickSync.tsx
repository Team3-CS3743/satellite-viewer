import { useCesium } from "resium";
import { useSelection } from "../selection/useSelection";
import { useEffect } from "react";
import { Cartesian2, ScreenSpaceEventHandler, ScreenSpaceEventType } from "cesium";





function PickSync() {
    const {viewer} = useCesium();
    const {setHovered, select} = useSelection();

    useEffect(() => {
        if (!viewer) return;
        const handler = new ScreenSpaceEventHandler(viewer.scene.canvas);

        const pickId = (pos: Cartesian2): number | null => {
            const picked = viewer.scene.pick(pos, 10, 10);  // this widends interactable area
            return typeof picked?.id === "number" ? picked.id : null;
        };

        let last: number | null = null;
        handler.setInputAction((e: ScreenSpaceEventHandler.MotionEvent) => {
            const id = pickId(e.endPosition);
            if (id === last) return;
            last = id;
            setHovered(id);
            viewer.scene.canvas.style.cursor = (id !== null) ? "pointer" : "default";
        }, ScreenSpaceEventType.MOUSE_MOVE);

        handler.setInputAction((e: ScreenSpaceEventHandler.PositionedEvent) => {
            select(pickId(e.position));
        }, ScreenSpaceEventType.LEFT_CLICK);

        return () => handler.destroy();
    }, [viewer, setHovered, select]);

    return null;

}

export default PickSync;