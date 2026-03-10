import {IMAGES} from "../../../assets/themes.tsx";
import {isMobile} from "react-device-detect";
import {scrollById} from "../../../utility/globalUtility.ts";
import GetCourseButton from "./GetCourseButton.tsx";

const FromZeroPanel=()=> {

    return (
        <>
            <div className={'f-dir-col seo-panel f-0-panel'}
            >
                <h1 id={'landing-page-header'}
                    className={'main-heading-style'}
                >
                    Zostań programistą – start i praca w IT
                </h1>
                <div
                    className={'f-0-panel-container'}
                    id={'container-to-focus'}
                >

                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <img
                            src={IMAGES.PC}
                            alt="PC image"
                            style={{ maxWidth: isMobile? '180px':'700px', width: '100%', opacity:0.85 }}
                        />
                    </div>

                    <div className={'flex-center f-dir-col'}>
                        <div >
                            <h2 className={'f-0-h2'}>Od zera do Fullstack Developera</h2>
                            <div>
                                Praktyczny kurs, który poprowadzi Cię od pierwszych linii kodu aż do gotowego portfolio
                                i pewności na rozmowie rekrutacyjnej. {isMobile ? '' : 'Zapisz się na darmowe zajęcia próbne.'}
                            </div>
                            <div className={'divider'}></div>
                        </div>

                        <div>
                            <p style={{fontWeight:'bold'}} className={'f-0-h2'}>Ale zaraz! Co tu się dzieje?</p>

                            <ol
                                className={'steps-list'}
                            >
                                {isMobile ?
                                    <>
                                        <li className="step-box">Rejestracja</li>
                                        <li className="step-box">Darmowe zajęcia próbne</li>
                                        <li className="step-box">Spotkania raz w tygodniu + zadania</li>
                                        <li className="step-box">Sprawdzamy postęp</li>
                                    </>
                                    :
                                    <>
                                        <li className="step-box">Rejestracja — szybko i bez zobowiązań.</li>
                                        <li className="step-box">Darmowe zajęcia próbne — poznaj metodykę.</li>
                                        <li className="step-box">Spotkania raz w tygodniu + zadania domowe.</li>
                                        <li className="step-box">Sprawdzamy postęp i idziemy dalej !</li>
                                    </>
                                }
                            </ol>
                        </div>
                    </div>
                </div>

                <div className={'flex-center gap-2'} style={{justifyContent: 'flex-end'}}>
                    <GetCourseButton/>

                    <button
                        className={ `flex-center gap-1 btn primary-btn-second  btn-medium`}
                        onClick={
                            ()=>{
                                scrollById('benefits-panel')
                            }}
                    >
                        Czytaj dalej
                    </button>
                </div>
            </div>
        </>
    )
}

export default FromZeroPanel;
