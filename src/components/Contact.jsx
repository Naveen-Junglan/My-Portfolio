import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
// import { FaLinkedin } from "react-icons/fa";
import { FaFilePdf } from "react-icons/fa6";
import { motion } from "motion/react"
import { useState } from "react";
import { PiEyeglassesDuotone } from "react-icons/pi";


export const Contact = () => {

    const [user, setUser] = useState({
        username:"",
        phone:"",
        email:"",
        subject:"",
        message:"",
    });

    const handleContact = (e) => {
        const { name, value } = e.target
        setUser((prev) => ({ ...prev, [name]: value }))
    };

    const handleFormSubmit = (event) => {
        event.preventDefault();
        console.log(user)
    }

    return (
        <div className="container" id="Contact">
            <div className="row">
                <div className="col-md-6 col-12 contact-info mb-5">
                    <h1 className="text-center text-white fw-bold bg-primary rounded-3">Get in Touch</h1>
                    <form action="" onSubmit={handleFormSubmit} className="py-5">
                        <div className="row">
                            <div className="col-md-11 col-11 ms-4">
                                <label htmlFor="username" className="form-label"><h6 className="text-warning ">Your Name</h6></label>
                                <input type="text" placeholder="Enter the Name" name="username" id="username" className="form-control" onChange={handleContact} value={user.name} />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-11 col-11 ms-4">
                                <label htmlFor="phone" className="form-label"><h6 className="text-warning text-start">Your Phone Number</h6></label>
                                <input type="number" placeholder="Enter the Phone Number" name="phone" id="phone" className="form-control" onChange={handleContact} value={user.phone} />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-11 col-11 ms-4">
                                <label htmlFor="email" className="form-label"><h6 className="text-warning ">Your Email</h6></label>
                                <input type="email" placeholder="Enter the Email" name="email" id="email" className="form-control" onChange={handleContact} value={user.email} />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-11 col-11 ms-4">
                                <label htmlFor="subject" className="form-label"><h6 className="text-warning ">Subject</h6></label>
                                <input type="text" placeholder="Enter the Subject" name="subject" id="subject" className="form-control" onChange={handleContact} value={user.subject} />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-11 col-11 ms-4">
                                <label htmlFor="message" className="form-label"><h6 className="text-warning ">Message</h6></label>
                                <textarea rows={6} type="text" placeholder="Enter the Message Here........"
                                    name="message" id="message" className="form-control" onChange={handleContact} value={user.message} />
                            </div>
                        </div>

                        <div className="row d-flex justify-content-around mt-4">
                            <motion.div whileHover={{ scale: 1.1 }} className="col-md-3 col-sm-3 col-4">
                                <button type="reset" name="reset" id="reset" className="btn btn-danger btn-outline-dark text-light">Reset</button>
                            </motion.div>

                            <motion.div whileHover={{ scale: 1.1, }} className="col-md-3 col-sm-3 col-4">
                                <button type="submit" onSubmit={handleFormSubmit} name="submit" id="submit" className="btn btn-success btn-outline-dark text-light">Submit</button>
                            </motion.div>
                        </div>
                    </form>
                </div>

                <div className="col-md-6 col-12">
                    <h1 className="text-center text-white fw-bold bg-primary rounded-3 ">Contact</h1>
                    <div className="contact-container">
                        <div className="contact-info my-5">
                            <motion.div whileHover={{  x: 4, scale: 1, }} className="contact-item">
                                <div className="contact-icon">
                                    <i>
                                        <FaPhone className="text-dark"/>
                                    </i>
                                </div>
                                <div className="contact-details">
                                    <h3 className="text-warning">Phone</h3>
                                    <p className="text-white">+91 8929742117</p>
                                    <p className="text-white">+91 9990645576</p>
                                </div>
                            </motion.div>

                            <motion.div whileHover={{ x: 4, scale: 1, }} className="contact-item">
                                <div className="contact-icon">
                                    <i>
                                        <MdEmail className="text-dark"/>
                                    </i>
                                </div>
                                <div className="contact-details">
                                    <h3  className="text-warning">Email</h3>
                                    <p className="text-white">naveenjunglan12@gmail.com</p>
                                    <p className="text-white">naveen8376singh@gmail.com</p>

                                </div>
                            </motion.div>

                            <motion.div whileHover={{ x: 4, scale: 1, }} className="contact-item">
                                <div className="contact-icon">
                                    <i>
                                        <FaLocationDot className="text-dark"/>
                                    </i>
                                </div>
                                <div className="contact-details">
                                    <h3  className="text-warning">Location</h3>
                                    <p className="text-white">Dwarka New Delhi, India </p>
                                    <p className="text-white">110077</p>
                                </div>
                            </motion.div>

                            <motion.div whileHover={{ x: 4, scale: 1, }} className="contact-item my-2">
                                <div className="contact-icon">
                                    <i>
                                        <FaFilePdf className="text-dark"/>
                                    </i>
                                </div>
                                <div className="contact-details">
                                    <h3  className="text-warning">Resume</h3>
                                    <p className="text-white">Updated Resume</p>
                                    <p className="text-white rounded-pill border border-1 border-light text-center bg-dark"><a href="https://drive.google.com/file/d/10Oy_xFZS1tWBX1tZgLef9kAOwFUg7-X4/view" target="_blank" className="nav-link"><span><PiEyeglassesDuotone className="fw-bold me-2"/>View PDF</span></a></p>
                                </div>
                            </motion.div>

                            {/* <motion.div whileHover={{ x: 4, scale: 1,,  }} className="contact-item">
                                <div className="contact-icon">
                                    <i>
                                        <FaLinkedin />
                                    </i>
                                </div>
                                <div className="contact-details">
                                    <h3  className="text-warning">LinkedIn</h3>
                                    <p className="text-white">linkedin.com/in/rahul-bhardwaj-b221022b1</p>
                                </div>
                            </motion.div>

                            <motion.div whileHover={{ x: 4, scale: 1, }} className="contact-item">
                                <div className="contact-icon">
                                    <i>
                                        <FaLinkedin />
                                    </i>
                                </div>
                                <div className="contact-details">
                                    <h3  className="text-warning">LinkedIn</h3>
                                    <p className="text-white">linkedin.com/in/rahul-bhardwaj-b221022b1</p>
                                </div>
                            </motion.div> */}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}