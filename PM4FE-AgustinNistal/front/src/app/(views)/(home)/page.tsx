import React from "react";
import { getProducts } from "@/app/helpers/servicies/products";
import ProductListClient from "./components/productList/productListClient";

const getData = async () => {
  const products = await getProducts();
  const categories: any[] = [];
  return { products, categories };
};

export default async function Home() {
  const { products, categories } = await getData();
  return (
    <>
      <section className="flex items-center justify-center w-full">
        <div className="flex flex-col items-center w-full py-8 mb-6 bg-green-100 rounded-lg shadow-md max-w-7xl md:flex-row">
        <div className="flex items-center justify-center flex-1 px-0">
        <img
          src="https://storage.googleapis.com/py-web--as-py--pro--static/images/Reciclaje_de_plastico.width-1920.jpg"
          alt="Eco Vida"
          className="object-cover h-64 mb-4 rounded shadow-lg w-84 md:mb-0"
        />
          </div>
          <div className="flex flex-col items-center flex-1 px-6 mb-6 md:items-start md:mb-0">
        <h1 className="mb-2 text-4xl font-bold text-green-800">Eco Vida</h1>
        <span className="mb-4 text-lg tracking-wide text-green-800 bg-green-100 font-chilanka">🌱 Productos 100% Reciclados</span>
        <p className="max-w-xl text-lg tracking-wide text-center text-green-700 font-chilanka md:text-left">
          Eco Vida es una iniciativa dedicada a promover un estilo de vida sostenible y consciente con el medio ambiente. Únete a nosotros para descubrir prácticas ecológicas, consejos y recursos que ayudan a cuidar nuestro planeta.
        </p>
          </div>
        </div>
      </section>
      <section className="flex flex-col items-center justify-center w-full">
        <h2 className="w-full my-6 text-2xl tracking-widest text-center text-green-700 font-boldonse max-w-7xl">Productos Reciclados</h2>
        <ProductListClient />
      </section>
    </>
  );
}
