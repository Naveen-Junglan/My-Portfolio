import { motion } from "motion/react"

export const OtherProps = (props) => {
    const { sub } = props.data
    return (
        <div className="col-md-4 col-6 text-center">
            <motion.div  whileHover={{ y: -6 }} className="skillprops">
                <h5 className="text-white bg-secondary rounded-4 p-4 mt-3"> { sub }</h5>
            </motion.div>
        </div>
    )
}
