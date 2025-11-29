import exp from "../api/experience.json"
import { ExperiencesProp } from './ExperiencesProp.jsx'

export const Experiences = () => {
    return (
        <div className="container" id="Experiences">
            <h1 className="text-center text-white bg-primary rounded-3">Experiences</h1>
            <div className="row">
                {exp.map((curEle) => {
                    return < ExperiencesProp key={curEle.id} data={curEle} />
                })}
            </div>
        </div>
    )
}
