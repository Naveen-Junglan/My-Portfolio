import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { TbGridDots } from "react-icons/tb";

export const Home = () => {

    useGSAP(() => {
        const tl = gsap.timeline()
        tl.from(".navbar-brand, .navbar ul li, img, h2, h3, #about", {
            y: 20,
            duration: 3,
            opacity: 0,
            stagger: 0.2,
        })
    })

    return (
        <div id="nav" className="container-fluid">
            <div className="homepage" id='Home'>
                <nav className="navbar navbar-expand-md fixed-top justify-content-between">
                    <div className="container">
                        <div className=""><a className="navbar-brand text-uppercase text-light text-wrap fw-bold" href="#Home">Naveen Singh Junglan</a></div>

                        <button className="navbar-toggler bg-success" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                            <TbGridDots />
                        </button>
                        <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <a href="#Home" className="nav-link text-uppercase text-center text-dark skillprops">Home</a>
                                </li>

                                <li className="nav-item">
                                    <a href="#About" className="nav-link text-uppercase text-center text-dark skillprops">About</a>
                                </li>

                                <li className="nav-item">
                                    <a href="#Experiences" className="nav-link text-uppercase text-center text-dark skillprops">Experiences</a>
                                </li>

                                <li className="nav-item">
                                    <a href="#Services" className="nav-link text-uppercase text-center text-dark skillprops">Services</a>
                                </li>

                                <li className="nav-item">
                                    <a href="#Skills" className="nav-link text-uppercase text-center text-dark skillprops">Skills</a>
                                </li>

                                <li className="nav-item">
                                    <a href="#Qualification" className="nav-link text-uppercase text-center text-dark skillprops">Qualifications</a>
                                </li>

                                <li className="nav-item">
                                    <a href="#Contact" className="nav-link text-uppercase text-center text-dark skillprops">Contact</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>

                <div className="container home-data">
                    <div className="row">
                        <div className="col-md-6">
                            <h2 className="text-dark text-center font-bold text-2xl text-uppercase">Welcome To Portfolio</h2>
                        </div>

                        <div className="col-md-6">
                            <h2 className="text-dark text-center font-bold text-uppercase text-2xl tracking-tight">Software & Full Stack Developer</h2>
                        </div>
                    </div>

                    <div className="row text-white pt-5" id="about">
                        <div className="col-md-6">
                            <div className="row">
                                <div className="col-md-12 col-12 py-3 text-center">
                                    <img className="image-fluid rounded-circle borde border-dark border-5" src="/Naveen Singh.jpg" alt="naveen" />
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <h4 className="py-3 text-justify">
                                 <span className='text-warning'>"""</span>A versatile professional web developer who can build and manage both the front-end (what the user sees and interacts with) and the back-end (the server, database, and logic) of a web application.<span className='text-warning'>"""</span>
                            </h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
