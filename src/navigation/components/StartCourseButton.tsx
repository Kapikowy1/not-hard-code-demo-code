import { isMobile } from "react-device-detect";
import { ArrowRightOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

interface StarCourseButtonProps {
    setIsMobileMenuVisible: (isMobileMenuVisible: boolean) => void;
}

const StartCourseButton = ({setIsMobileMenuVisible}:StarCourseButtonProps) => {
    const navigate = useNavigate();

    return (
        <button
            className={`w-100 flex-center gap-1 btn primary-btn-second ${
                isMobile ? "btn-medium" : "btn-large"
            } start-course-button`}
            onClick={() => {
                setIsMobileMenuVisible(false)
                navigate("/get-course")
            }}
        >
            <div style={{whiteSpace: 'nowrap'}}>Wejdź w IT</div>
            <ArrowRightOutlined style={{ fontSize: "1.3rem" }} />
        </button>
    );
};

export default StartCourseButton;
