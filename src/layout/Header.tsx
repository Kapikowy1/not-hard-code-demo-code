import { isMobile } from "react-device-detect";
import { useState, useRef, useEffect } from "react";
import MenuIcon from "../navigation/components/MenuIcon.tsx";
import { IMAGES } from "../assets/themes.tsx";
import Navigation from "../navigation/components/Navigation.tsx";
import { useNavigate } from "react-router-dom";

const Header = () => {
    const [isMobileMenuVisible, setIsMobileMenuVisible] = useState(false);
    const panelRef = useRef<HTMLDivElement | null>(null);
    const navigate = useNavigate();

    const navToHome = () => {
        setIsMobileMenuVisible(false);
        navigate("/");
    };

    // 👇 Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                isMobileMenuVisible &&
                panelRef.current &&
                !panelRef.current.contains(event.target as Node)
            ) {
                setIsMobileMenuVisible(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMobileMenuVisible]);

    return (
        <div
            id={"custom-navigation"}
            className={"flex-center navigation-container"}
        >
            {isMobile ? (
                <div
                    className={"flex-center w-100"}
                    style={{ justifyContent: "space-between" }}
                >
                    <img
                        className={"new-logo"}
                        onClick={navToHome}
                        src={IMAGES.new_logo}
                        alt="Logo_not_hard_code"
                    />

                    <MenuIcon
                        isMobileMenuVisible={isMobileMenuVisible}
                        setIsMobileMenuVisible={setIsMobileMenuVisible}
                    />
                </div>
            ) : (
                <div
                    className={"flex-center w-100"}
                    style={{ justifyContent: "flex-start" }}
                >
                    <div className={"flex-center"}>
                        <img
                            className={"new-logo"}
                            onClick={navToHome}
                            src={IMAGES.new_logo}
                            alt="Logo_not_hard_code"
                        />
                    </div>

                    <Navigation
                        setIsMobileMenuVisible={setIsMobileMenuVisible}
                    />
                </div>
            )}

            {isMobile && (
                <div
                    ref={panelRef}
                    className={"left-side-panel"}
                    style={{
                        transform: isMobileMenuVisible
                            ? "translateX(0)"
                            : "translateX(-100%)",
                    }}
                >
                    <img
                        style={{
                            marginTop: "2rem",
                            marginLeft: "1rem",
                            maxWidth: "85%",
                        }}
                        className={"new-logo"}
                        onClick={navToHome}
                        src={IMAGES.new_logo}
                        alt="Logo_not_hard_code"
                    />

                    <Navigation
                        setIsMobileMenuVisible={setIsMobileMenuVisible}
                    />
                </div>
            )}
        </div>
    );
};

export default Header;