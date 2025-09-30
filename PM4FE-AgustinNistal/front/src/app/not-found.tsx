import React from "react";
import ContainerMain from "./components/layout/containerMain/containerMain";
import NavBar from "./components/layout/navBar/navBar";
import Footer from "./components/layout/navBar/footer/footer";

const NotFoundPage = () => {
  return (
    <>
      <NavBar />
      < ContainerMain>
      
      <div className="flex flex-col items-center justify-center min-h-[40vh]">
        <h1 className="text-4xl font-bold text-red-600 mb-4">404 - Not Found</h1>
        <p className="text-lg text-gray-600">The page you are looking for does not exist.</p>
      </div>

      </ContainerMain>
      <Footer />
    </>
  );
};

export default NotFoundPage;
