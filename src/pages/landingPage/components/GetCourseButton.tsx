import {isMobile} from "react-device-detect";
import {useNavigate} from "react-router-dom";


const GetCourseButton =()=>{
    const navigate = useNavigate();

    return(
        <button
            className={ `btn primary-btn-second btn-medium btn-outlined`}
            onClick={()=>{
                navigate("/get-course")
            }}
        >
            {
                isMobile ? 'Zapisz się' : 'Zapisz się na darmowe zajęcia'
            }
        </button>
    )
}


export default GetCourseButton;