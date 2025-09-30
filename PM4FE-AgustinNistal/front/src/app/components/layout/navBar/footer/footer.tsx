import React from "react";
import { FaRecycle } from "react-icons/fa";
import NavBarItem from "../navBarItem";
import { routes } from "@/app/helpers/routes";
import { NavLinks } from "@/app/helpers/constants/navLinks";

const Footer = () => {
  return (
    <footer className="bg-transparent rounded-lg shadow-sm ">
      <div className="w-full max-w-screen-xl p-4 mx-auto md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <a
            href={routes.home}
            className="flex items-center mb-4 space-x-3 sm:mb-0 rtl:space-x-reverse"
          >
          <FaRecycle className="h-10 text-white" />
            <span className="self-center text-2xl font-semibold text-white whitespace-nowrap">
              Eco Vida
            </span>
          </a>
          <div className="hidden w-full md:block md:w-auto" id="navbar-default">
      <ul className="flex flex-col p-4 mt-4 text-white bg-transparent border border-gray-100 rounded-lg font-chilanka ffont-medium md:p-0 md:flex-row md:space-x-8 md:mt-0 md:border-0">
{NavLinks.map((link) => (
        <NavBarItem key={link.href} href={link.href} label={link.label} />
      ))}
      </ul>
    </div>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        <span className="block text-sm text-white font-chilanka sm:text-center">
          © 2025{" "}
          <a href={routes.home} className="hover:underline">
            Eco Vida
          </a>
          . All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;