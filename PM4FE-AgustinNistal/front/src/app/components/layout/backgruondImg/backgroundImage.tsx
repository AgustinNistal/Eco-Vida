import React, { FC } from "react";

interface BackgroundImageProps {
  children: React.ReactNode;
}


const BackgroundImage:FC<BackgroundImageProps> = ({ children }) => {
  return (
    <div className="bg-[url('https://ik.imagekit.io/ankxi835d/zuzanna-szczepanska-ayfiHJhrzn8-unsplash.jpg?updatedAt=1752293524148')] bg-cover bg-center bg-no-repeat min-h-screen
    ">
      {children}
    </div>
  );
};

export default BackgroundImage;