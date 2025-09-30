import Link from "next/link";
import React, { FC } from "react";
interface NavBarItemProps {
    href: string;
    label: string;
}
const NavBarItem : FC<NavBarItemProps> = (
    {href = '#', label ='Label link'}
) => {
    return (
        <li>
          <Link href={href} className="block px-3 py-2 text-white text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-green-700 md:p-0 font-chilanka ">{label}</Link>
        </li>
    )
}

export default NavBarItem;
