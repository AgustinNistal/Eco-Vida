import ContainerMain from "@/app/components/layout/containerMain/containerMain";
import React from "react";

import BackgroundImageLanding from "./components/backgrourndLanding";
import ProductListLanding from "@/app/(views)/(home)/components/productListLanding/productLisLanding";
import { FaRecycle } from "react-icons/fa6";

const LandingPage = () => {
    return (
        <BackgroundImageLanding>

        <ContainerMain>
        <div className="flex flex-col items-center justify-center w-full min-h-[80vh]  p-4 bg-orange-500/75">
            <div className="flex flex-col items-center justify-center p-6 mb-6 rounded-lg h-fit bg-gradient-to-br from-green-100 to-green-200">
                <FaRecycle className="mb-2 text-4xl font-bold text-green-800"/>
        <h1 className="mb-2 text-4xl font-bold text-green-800">Eco Vida</h1>
        <span className="mb-4 text-lg tracking-wide text-green-800 bg-green-100 font-chilanka">🌱 Productos 100% Reciclados</span>
        <p className="max-w-xl text-lg tracking-wide text-center text-green-700 font-chilanka md:text-left">
          Eco Vida es una iniciativa dedicada a promover un estilo de vida sostenible y consciente con el medio ambiente. Únete a nosotros para descubrir prácticas ecológicas, consejos y recursos que ayudan a cuidar nuestro planeta.
        </p>
          </div>
            <ProductListLanding/>
        </div>
        </ContainerMain>
        </BackgroundImageLanding>
    );
};

export default LandingPage;
