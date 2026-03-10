import {CloseOutlined, MenuOutlined} from "@ant-design/icons";


interface MenuIconProps {
    setIsMobileMenuVisible:(isMobileMenuVisible:boolean) => void;
    isMobileMenuVisible:boolean;
}

const MenuIcon=({setIsMobileMenuVisible, isMobileMenuVisible}:MenuIconProps)=> {

    return (
        <div className={'menu-hamburger'}
            onClick={()=>setIsMobileMenuVisible(!isMobileMenuVisible)}
        >
            {isMobileMenuVisible ?
                <CloseOutlined />
                :
                <MenuOutlined/>
            }
        </div>
    )
}

export default MenuIcon;

