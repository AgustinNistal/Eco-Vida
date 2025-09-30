import React, { FC } from "react";
import NavBar from "../components/layout/navBar/navBar";
import Footer from "../components/layout/navBar/footer/footer";
import ContainerMain from "../components/layout/containerMain/containerMain";
import BackgroundImage from "../components/layout/backgruondImg/backgroundImage";
 interface LayoutMainViewProps {
    children:React.ReactNode; 
 }
 const LayoutMainViews: FC<LayoutMainViewProps> = ({ children }) => {
    return <>
      <BackgroundImage>
      <NavBar />
      <ContainerMain>
      {children}
      </ContainerMain>
      <Footer/>
      </BackgroundImage>
    </>;
 }

 export default LayoutMainViews