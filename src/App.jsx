import { Home } from "./components/Home"
import { About } from "./components/About"
import { Footer } from "./components/Footer"
import { Contact } from "./components/Contact"
import { Services } from "./components/Services"
import { Qualifications } from "./components/Qualifications"
import { Skills } from "./components/Skills.jsx"
import { Experiences } from "./components/Experiences.jsx"

export const App = () => {
    return (
        <>
            <Home/>
            <About/>
            <Experiences/>
            <Services/>
            <Qualifications/>
            <Skills/>
            <Contact/>
            <Footer/>
        </>
    )
}
