import React, { FC } from "react";

interface BackgroundImageProps {
  children: React.ReactNode;
}


const BackgroundImageAuth:FC<BackgroundImageProps> = ({ children }) => {
  return (
    <div className="bg-[url('https://ik.imagekit.io/ankxi835d/wang-binghua-uMxzq_nh5Q4-unsplash.jpg?updatedAt=1752775940274')] bg-cover bg-center bg-no-repeat min-h-screen justify-center align-items-center flex
    ">
      {children}
    </div>
  );
};

export default BackgroundImageAuth;