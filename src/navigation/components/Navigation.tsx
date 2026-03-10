import {Link} from "react-router-dom";
import StartCourseButton from "./StartCourseButton.tsx";

interface NavigationContentProps {
    setIsMobileMenuVisible: (isMobileMenuVisible: boolean) => void;
}

const Navigation = ({setIsMobileMenuVisible}:NavigationContentProps) => {


    return (
        <nav className="w-100">
            <ul className={'custom-nav'}>

                <li>
                    <Link onClick={()=>{setIsMobileMenuVisible(false)}} to="/about">O nas </Link>
                </li>
                <li>
                    <Link onClick={()=>{setIsMobileMenuVisible(false)}} to="/contact">Kontakt</Link>
                </li>
                <li style={{alignSelf:'center'}}>
                    <StartCourseButton setIsMobileMenuVisible={setIsMobileMenuVisible} />
                </li>
            </ul>
        </nav>
    )
}

export default Navigation;