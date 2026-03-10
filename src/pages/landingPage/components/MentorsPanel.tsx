import {IMAGES} from "../../../assets/themes.tsx";
import {isMobile} from "react-device-detect";
import {useNavigate} from "react-router-dom";

const MentorsPanel=()=> {

    const navigate = useNavigate();

    return (
        <>
            <div
                id={'mentors-panel'}
                className={`f-dir-col ${isMobile ? '' : 'gap-3'} seo-panel`}
                style={{justifyContent: 'flex-start', display: 'flex',  alignSelf: 'flex-end'}}
            >
                <h4 style={{fontSize:'1.5rem', margin:0}}>Mentorzy kursu</h4>
                <div className={'divider'}></div>
                <div className={'mentor-panel'} >
                        <img
                            className='avatar'
                            src={IMAGES.kapi}
                            alt="Kacper Dolecki"
                            style={{maxWidth:'150px'}}
                        />
                    <div>
                        <strong>Kacper Dolecki</strong>
                        {isMobile ?
                            <>
                                <p>Full-stack developer skupiony na nowoczesnym frontend.</p>
                                <p>Programista firmy e-Orzecznik - informatyzacja medycyny pracy.</p>
                                <p>Na kursie nauczę Cię praktycznego HTML, CSS, JS, React oraz dobrych praktyk.</p>
                            </>
                            :
                            <>
                            <p>Full-stack developer ze szczególnym naciskiem na nowoczesny frontend.</p>
                            <p>W pracy nad platformą e-Orzecznik tworzę rozwiązania wykorzystywane w całej Polsce w obszarze medycyny pracy.</p>
                            <p>Na kursie pokażę Ci w praktyce, jak projektować aplikacje i pisać kod w HTML, CSS, JavaScript i React — w oparciu o zasady Clean Code i SOLID.</p>
                            </>
                        }

                    </div>

                </div>

                <div className={'mentor-panel'} >
                    <div
                        style={{
                            backgroundColor: '#FFB347',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            border: '5px solid white',
                            fontWeight:'bold',
                            fontSize:'1.5rem',
                        }}
                        className="avatar"
                    >
                        MM
                    </div>

                    <div>
                        <strong>Michał Motyka</strong>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        <p>Phasellus sed nulla lectus. Vestibulum eget orci purus. Praesent efficitur dui nunc.</p>

                    </div>

                </div>
                <div className={'flex-center gap-2'} style={{justifyContent: 'flex-end'}}>
                    <button
                        onClick={() => {
                            navigate("/get-course")
                        }}
                        className={ `btn primary-btn-second btn-medium `}
                    >
                        Zapisz się na kurs !
                    </button>
                </div>
            </div>
        </>
    )
}

export default MentorsPanel;
