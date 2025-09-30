import React, { FC } from "react";

interface BackgroundImageProps {
  children: React.ReactNode;
}


const BackgroundImageLanding:FC<BackgroundImageProps> = ({ children }) => {
  return (
    <div className="bg-[url('https://ik.imagekit.io/ankxi835d/evgeny-karchevsky-k1tUxfs8JYY-unsplash.jpg?updatedAt=1752293523935')] bg-cover bg-center bg-no-repeat min-h-screen justify-center items-center flex
    ">
      {children}
    </div>
  );
};

export default BackgroundImageLanding;