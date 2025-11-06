import logo  from "../assets/logo.png"
import { IoLibrary } from "react-icons/io5";

export const Header = ()=>{
    return<>
    <header className="header">
    <img src ={logo} alt="logo.img" className="logo"></img>
    
    <button >
        <IoLibrary /> Library
    </button>
    </header>

    </>
}