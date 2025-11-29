import skills from "../api/skills.json"
import { motion } from "motion/react"
import { SkillProps } from "./SkillProps.jsx"
import { OtherProps } from "./OtherProps.jsx"
import Other from "../api/other.json"


export const Skills = () => {

    return (
       <div className="container" id="Skills">
           <h1 className="text-center text-white bg-primary rounded-3">Skills</h1>
         <motion.div id="" className="" initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }} whileHover={{ color: "black" }}>
            <div className="row">
                <h4 className="text-warning mt-4 fw-bold"><u className="mt-3 ms-5">Technical</u></h4>
                {skills.map((skill) => {
                    return (
                        <SkillProps  Key={skill.id} data={skill}/>
                    )
                })}
            </div>

            <div className="row">
                <h4 className="text-warning mt-4 fw-bold"><u className="mt-3 ms-5">Other</u></h4>
                {Other.map((skill) => {
                    return (
                        <OtherProps  Key={skill.id} data={skill}/>
                    )
                })}
            </div>
        </motion.div>
       </div>
    )
    
}