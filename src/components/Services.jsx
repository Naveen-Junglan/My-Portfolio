import service from "../api/services.json"
import { ServiceProp } from "./ServiceProp.jsx"

export const Services = () => {
    return (
        <div className="container text-white" id="Services" >
            <h1 className="text-center fw-bold bg-primary rounded-3">Services</h1>
            <div className="row">
                {service.map((curEle) => {
                    return < ServiceProp key={curEle.id} data={curEle}/>
                })}
            </div>
        </div >
    )
}

