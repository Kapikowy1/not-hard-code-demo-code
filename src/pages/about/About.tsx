import {IMAGES} from "../../assets/themes.tsx";
import WhoAreWeSection from "./components/WhoAreWeSection.tsx";
import HowDoWeLearnSection from "./components/HowDoWeLearnSection.tsx";
import ResultsSection from "./components/ResultsSection.tsx";
import {useEffect} from "react";
import {scrollById} from "../../utility/globalUtility.ts";

const About = () => {


    useEffect(() => {
        scrollById('about-us-header')
    },[])


    return (
        <div
            className="flex-center f-dir-col new-page-container "
            style={{
                backgroundImage: `url(${IMAGES.bg_coding})`,
            }}
            id="main"
        >
            <h1 id={'about-us-header'} style={{
                width: '100%',
                textAlign: 'center',
                backgroundColor: 'white',
            }}> O nas</h1>

            {/* Sekcja: Kim jesteśmy */}
            <WhoAreWeSection/>

            {/* Sekcja: Jak uczymy */}
            <HowDoWeLearnSection/>

            {/* Sekcja: Efekt końcowy */}
            <ResultsSection/>
        </div>
    );
};

export default About;
