import {scrollById} from "../../../utility/globalUtility.ts";
import GetCourseButton from "./GetCourseButton.tsx";

const VideoPanel=()=> {

    return (
        <>
            <div id={'video-panel'} className={'seo-panel'} >

                <h3>Obejrzyj krótkie wprowadzenie</h3>
                <div className={'divider'}></div>

                <div className={'flex-center'} style={{ marginTop: "10px", width: "100%" }}>
                    <iframe
                        className='yt-frame'
                        src="https://www.youtube.com/watch?v=UKYWWfR_GKA&list=PLSdoVPM5WnndSQEXRz704yQkKwx76GvPV&index=13"
                        title="Wprowadzenie do kursu"
                        allowFullScreen
                    ></iframe>
                </div>
                <p style={{ marginTop: "10px" }}>
                    Film pokazuje jak wyglądają zajęcia i czego możesz się spodziewać w pierwszych tygodniach.
                </p>
                <div className={'flex-center gap-2'} style={{justifyContent: 'flex-end'}}>
                    <GetCourseButton/>

                    <button
                        className={ `flex-center gap-1 btn primary-btn-second  btn-medium`}
                        onClick={
                            ()=>{
                                scrollById('benefits-panel')
                            }}
                    >
                        Co zyskujesz ?

                    </button>
                </div>

            </div>
        </>
    )
}

export default VideoPanel;
