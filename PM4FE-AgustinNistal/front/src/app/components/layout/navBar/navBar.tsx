import React from "react";
import { FaRecycle } from "react-icons/fa";
import { routes } from "@/app/helpers/routes";
import NavBarAuth from "./navBarAuth";
const NavBar = () => {
    return (

<nav className="bg-transparent">
  <div className="flex flex-wrap items-center justify-between max-w-screen-xl p-4 mx-auto ">
    <div className="flex items-center justify-between w-full gap-4 md:w-auto">
    <a href={routes.home} className="flex items-center space-x-3 rtl:space-x-reverse">
        <FaRecycle className="h-20 text-white" />
        <span className="self-center text-2xl font-bold text-white whitespace-nowrap font ">Eco Vida</span>
    </a>
  
    </div>
    
    <NavBarAuth />
  </div>
</nav>

    );
}

export default NavBar
