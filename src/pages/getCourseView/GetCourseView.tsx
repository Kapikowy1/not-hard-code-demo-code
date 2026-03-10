import {isMobile} from "react-device-detect";
import {IMAGES} from "../../assets/themes.tsx";
import CourseForm from "./components/CourseForm.tsx";
import CourseFormInfo from "./components/CourseFormInfo.tsx";
import CourseAdditionalInfo from "./components/CourseAdditionalInfo.tsx";
import {useEffect} from "react";
import {scrollById} from "../../utility/globalUtility.ts";

const GetCourseView = () => {

    useEffect(() => {
        scrollById('get-course-header')
    },[])

    return (
        <div
             className="flex-center f-dir-col new-page-container"
             style={{
                 backgroundImage: `url(${IMAGES.bg_coding})`,
                 padding: isMobile ? "1rem 0" : "3rem 0",
             }}
             id="main"
        >
            <div style={{backgroundColor: "rgb(255, 255, 255, 0.7)", maxWidth: "100vw"}}>
                <h1 id={'get-course-header'} style={{ marginBottom: "20px", textAlign:'center'}}>Zapisz się na kurs</h1>

                <div
                    className={'layout-with-form'}
                >
                    <CourseForm/>

                    <CourseFormInfo/>
                </div>

            </div>

            <CourseAdditionalInfo/>

        </div>
    );
};

export default GetCourseView;
