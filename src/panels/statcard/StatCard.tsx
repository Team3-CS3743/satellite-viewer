import styles from "./StatCard.module.css"
import { useSatelliteDetails } from "../../api/useSatelliteDetails";
import { useSelection } from "../../selection/useSelection";

function StatCard(){
    const {selectedId, select} = useSelection();
    const {details, status, error} = useSatelliteDetails(selectedId);

    if(selectedId === null) return null;



    return (
        <div className={`panel stack ${styles.card}`}>
            <div className={`row ${styles.header}`}>
                <strong>{details?.payload_name ?? `NORAD ${selectedId}`}</strong>
                <button onClick={() => select(null)}>x</button>
            </div>

            {status === "loading" && <span>Loading...</span>}
            {status === "error" && <span>{error ?? "Details unavailable"}</span>}

            {details && (
                <dl className={`${styles.facts}`}>
                    <dt>NORAD</dt>       <dd className="mono">{details.norad_id}</dd> 
                    <dt>Piece</dt>       <dd className="mono">{details.piece ?? "-"}</dd> 
                    <dt>Type</dt>        <dd>{details.sat_type ?? "-"}</dd> 
                    <dt>Owner</dt>       <dd>{details.owner ?? "-"}</dd> 
                    <dt>Country</dt>     <dd>{details.country_full ?? details.country ?? "-"}</dd> 
                    <dt>Launched</dt>    <dd>{details.launch_date ?? details.ldate ?? "-"}</dd> 
                    <dt>Site</dt>        <dd>{details.site_full ?? details.site ?? "-"}</dd> 
                    <dt>Orbit</dt>       <dd>{details.op_orbit ?? "-"}</dd> 
                    <dt>Status</dt>      <dd>{details.status ?? "-"}</dd> 
                </dl>
            )}
        </div>
    );

}

export default StatCard;