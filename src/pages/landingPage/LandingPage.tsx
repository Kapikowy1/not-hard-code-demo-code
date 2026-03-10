import {IMAGES} from "../../assets/themes.tsx";
import FromZeroPanel from "./components/FromZeroPanel.tsx";
// import VideoPanel from "./components/VideoPanel.tsx";
import BenefitsPanel from "./components/BenefitsPanel.tsx";
import MentorsPanel from "./components/MentorsPanel.tsx";
import {useEffect} from "react";
import {scrollById} from "../../utility/globalUtility.ts";

const LandingPage=()=> {

    useEffect(() => {
        scrollById('landing-page-header')
    },[])

    return (
        <div
            id="main"
            className="new-page-container"
            style={{
                backgroundImage: `url(${IMAGES.bg_coding})`,
                minHeight: "100vh",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed"
            }}
        >
            <div
                className="landing-page-overlay"
            ></div>

            <div
                className={'flex-center f-dir-col gap-10'}
                style={{
                    position: 'relative',
                    zIndex: 2,
                }}
            >

                {/*//TODO: tu umieścić h2*/}
                <FromZeroPanel/>

                {/*<VideoPanel/>*/}

                <BenefitsPanel/>

                <MentorsPanel/>

            </div>
        </div>
    )
}

export default LandingPage;
