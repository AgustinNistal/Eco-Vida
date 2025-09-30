import React, { FC } from "react";
import ContainerMain from "../../components/layout/containerMain/containerMain";
import Image from "next/image";
import BackgroundImageAuth from "./componenets/backgruondImgAuth/backgroundImageAuth";

interface LayoutMainAuthProps {
  children: React.ReactNode;
}

const LayoutMainAuth: FC<LayoutMainAuthProps> = ({ children }) => {
  return (
    <BackgroundImageAuth>
      <ContainerMain>
        <div className="flex w-full min-h-[60vh]">
          
          <div className="flex items-center justify-center w-1/2 h-full bg-orange-500/75">
            <div className="w-11/12 max-w-md p-8 bg-white rounded-lg shadow-lg bg-opacity-90">
              {children}
            </div>
          </div>

         
          <div className="relative w-1/2 h-full">
            <Image
              src="https://ik.imagekit.io/ankxi835d/ocg-saving-the-ocean-cyxRGU7keTw-unsplash.jpg?updatedAt=1752293523511"
              alt="reciclaje"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
        </div>
      </ContainerMain>
    </BackgroundImageAuth>
  );
};

export default LayoutMainAuth;