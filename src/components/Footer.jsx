import { motion } from "motion/react"
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
// import { RiTelegramLine } from "react-icons/ri";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

export const Footer = () => {
    return (
        <footer className="text-center text-white bg-secondary mt-4">
            <div className="container">
                <section className="mt-2">
                    <div className="row text-center d-flex justify-content-between pt-3" id="footer">
                        <div className="col-md-1">
                            <h6 className="text-uppercase font-weight-bold text-center">
                                <a href="#Home" className="text-white text-decoration-none">Home</a>
                            </h6>
                        </div>

                        <div className="col-md-1">
                            <h6 className="text-uppercase font-weight-bold text-center">
                                <a href="#About" className="text-white text-decoration-none">About</a>
                            </h6>
                        </div>

                        <div className="col-md-1">
                            <h6 className="text-uppercase font-weight-bold text-center">
                                <a href="#Experiences" className="text-white text-decoration-none">Experinces</a>
                            </h6>
                        </div>

                        <div className="col-md-1">
                            <h6 className="text-uppercase font-weight-bold text-center">
                                <a href="#Services" className="text-white text-decoration-none">Services</a>
                            </h6>
                        </div>

                        <div className="col-md-1">
                            <h6 className="text-uppercase font-weight-bold text-center">
                                <a href="#Qualification" className="text-white text-decoration-none">Qualifications</a>
                            </h6>
                        </div>

                        <div className="col-md-1">
                            <h6 className="text-uppercase font-weight-bold text-center">
                                <a href="#Skills" className="text-white text-decoration-none">Skills</a>
                            </h6>
                        </div>
                        <div className="col-md-1">
                            <h6 className="text-uppercase font-weight-bold text-center">
                                <a href="#Contact" className="text-white text-decoration-none">Contact</a>
                            </h6>
                        </div>
                    </div>
                </section>

                <hr />

                <section>
                    <div className="row d-flex justify-content-center">
                        <div className="col-lg-8">
                            <h5 className="text-center text-dark fw-bold">
                                DECLARATION
                            </h5>
                                <em style={{ fontSize : "1rem", }} className="text-dark text-justify p-5 mx-2  fw-bold">"I hereby declare that all the information provided abobe in this portfolio is true and accurate to the best of my knowledge and belief".</em>
                        </div>
                    </div>
                </section>
                <hr />

                <section className="text-center mb-3 col-12" id="icons">
                    <a href="https://www.instagram.com/tinkujunglan12?igsh=MWc3Mm1mcXk1dnBwdw==" target="_blank" className="text-white me-2">
                        <motion.div className="skillprops" whileHover={{ scale: 1.2, y: -10 }}><FaInstagram /></motion.div>
                    </a>
                    <a href="https://www.facebook.com/share/1AQgixivgZ/" className="text-white me-2">
                        <motion.div className="skillprops" whileHover={{ scale: 1.2, y: -10 }}><FaFacebook /></motion.div>
                    </a>

                    <a href="https://wa.me/qr/HHS2Y7FEY3V3G1" target="_blank" className="text-white me-2">
                        <motion.div className="skillprops" whileHover={{ scale: 1.2, y: -10 }}><FaWhatsapp /></motion.div>
                    </a>

                    <a href="https://x.com/naveenjunglan12?t=R_ImuFhj2DZWZxGo9eDynA&s=08" target="_blank" className="text-white me-2">
                        <motion.div className="skillprops" whileHover={{ scale: 1.2, y: -10 }}><FaSquareXTwitter /></motion.div>
                    </a>

                    {/* <a href="t.me/Tinkujungla12" target="_blank" className="text-white me-2">
                        <motion.div className="skillprops" whileHover={{ scale: 1.2, y: -10 }}><RiTelegramLine /></motion.div>
                    </a> */}
                    
                    <a href="https://github.com/Naveen-Junglan" target="_blank" className="text-white me-2">
                        <motion.div className="skillprops" whileHover={{ scale: 1.2, y: -10 }}><FaGithub /></motion.div>
                    </a>
                    <a href="https://linkedin.com/comm/mynetwork/discovery-see-all?usecase=PEOPLE_FOLLOWS&followMember=naveen-81375b307" target="_blank" className="text-white me-2">
                        <motion.div className="skillprops" whileHover={{ scale: 1.2, y: -10 }}><FaLinkedin /></motion.div>
                    </a>
                    
                </section>
            </div>



            <div
                className="text-center p-3"
                style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
            >
                <h6 className="d-flex justify-content-center"> © 2025 Copyright : Naveen Singh Junglan</h6>
            </div>
        </footer>
    )
}