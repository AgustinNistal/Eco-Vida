import React, { FC } from "react";

interface ContainerMainProps {
  children: React.ReactNode;
}


const ContainerMain:FC<ContainerMainProps> = ({ children }) => {
  return (
    <main className="flex-grow  mx-auto max-w-7xl px-4 py-8 sm:px-6 md:px-8 lg:px-10 xl:px-12 min-h-[calc(100vh-260px)]
    flex flex-col  justify-center items-center
    
    ">
      {children}
    </main>
  );
};

export default ContainerMain;
