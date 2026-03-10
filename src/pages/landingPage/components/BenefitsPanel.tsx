import {isMobile} from "react-device-detect";
import {scrollById} from "../../../utility/globalUtility.ts";
import {IMAGES} from "../../../assets/themes.tsx";
import GetCourseButton from "./GetCourseButton.tsx";

const BenefitsPanel=()=> {

    return (
        <>

            <div
                id={'benefits-panel'}
                className={'f-dir-col seo-panel'}
                style={{
                    justifyContent: 'flex-start',
                    display: 'flex',
                    alignSelf: 'flex-start',
                    gap:`${isMobile ? '0.7rem' : '1.5rem'}`,
                }}
            >
                <div className={'flex-center'}>

                    { !isMobile &&
                        <div className={'w-60 flex-center f-dir-col'}>

                                <img
                                    src={IMAGES.team}
                                    alt="Work"
                                    style={{maxWidth: '320px', alignSelf: 'center', margin:'1rem 1rem'}}
                                />
                        </div>
                    }


                    {/*<div className={'divider'}></div>*/}
                    <div className="benefits">
                        <p style={{margin:0, alignSelf:'flex-start', fontSize:'1.8rem', fontWeight:'bold'}}>Co zyskujesz:</p>

                        <div className="benefit">
                            <div className={'benefit-icon'} >🔧</div>
                            <div><strong>Frontend & Backend</strong>
                                <div className="small">HTML, CSS, JS, Node, bazy danych — wszystko krok po kroku.
                                </div>
                            </div>
                        </div>
                        <div className="benefit">
                            <div className={'benefit-icon'}>💬</div>
                            <div><strong>Praktyczne myślenie</strong>
                                <div className="small">Rozumiesz rozwiązania, nie tylko kopiujesz.</div>
                            </div>
                        </div>
                        <div className="benefit">
                            <div className={'benefit-icon'} >🚀</div>
                            <div><strong>Portfolio</strong>
                                <div className="small">Gotowe projekty, które zaprezentujesz rekruterom.</div>
                            </div>
                        </div>
                        <div className="benefit">
                            <div className={'benefit-icon'} >🤝</div>
                            <div><strong>Wsparcie grupy</strong>
                                <div className="small">Małe grupy, feedback i mentoring.</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={'flex-center gap-2'} style={{justifyContent: 'flex-end'}}>
                    <GetCourseButton/>

                    <button
                        className={ `flex-center gap-1 btn primary-btn-second  btn-medium`}
                        onClick={
                            ()=>{
                                scrollById('mentors-panel')
                            }}
                    >
                        Poznaj mentorów

                    </button>
                </div>
            </div>
        </>
    )
}

export default BenefitsPanel;
