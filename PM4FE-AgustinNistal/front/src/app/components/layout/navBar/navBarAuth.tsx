'use client';
import React from "react"; 
import Button from "../../button/button";
import Link from "next/link";
import { routes } from "@/app/helpers/routes";
import { BsCart4 } from "react-icons/bs";
import { GrLogout } from "react-icons/gr";
import { useCartContext } from "@/app/context/cartcontext"
import { HiOutlineUserCircle } from "react-icons/hi";
import { useAuth } from "@/app/context/authcontext";
const NavBarAuth = () => {
    const {isAuth, resetuserData , user} = useAuth();
    const { total, resetCart } = useCartContext(); 

const Logout = () => {
    resetuserData();
    resetCart();
    location.assign(routes.home);
}


if(isAuth === null) {
return <div>Cargando...</div>;
}
    if (!isAuth) {
        return (
            <div>
                <Link href={routes.logIn}>
                    <Button label="Iniciar Sesión"  />
                </Link>
                <Link href={routes.register}>
                    <Button label="Registrarse"  />
                </Link>
            </div>
        );
    }
    return (
        <div className="flex flex-row items-center justify-between space-x-4 rtl:space-x-reverse">
    
      <div className="relative">
        <Link href={routes.cart}>
          <BsCart4 className="w-6 h-6 text-white" />
        </Link>

        {total > 0 && (
          <span className="absolute -top-2 -right-2 bg-lime-900 text-white rounded-full px-2 py-0.5 text-xs font-semibold">
            {total}
          </span>
        )}
      </div>

<Link href={routes.profile}>
     <div className="flex items-center space-x-2 rtl:space-x-reverse">
<HiOutlineUserCircle className="w-8 h-8 text-white cursor-pointer" /> 
<span className="text-white uppercase cursor-pointer "> {user.name}</span>
        </div>
</Link>
<div onClick={Logout}>
      <GrLogout className="w-6 h-6 text-white " />
</div>
        </div>
   
    );
}

export default NavBarAuth;