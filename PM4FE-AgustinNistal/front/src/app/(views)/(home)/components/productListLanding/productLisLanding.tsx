'use client';
import React, { FC, useEffect } from "react";
import ProductCard from "../productCard/productCard";
import { getProducts } from "@/app/helpers/servicies/products";

const ProductListLanding: FC = () => {
  const [products, setProducts] = React.useState<IProduct[]>([]);

  useEffect(() => {
    const request = async () => {
      const products = await getProducts();
      setProducts(products);
    };
    request();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-[1200px]">
      {products?.slice(0, 3).map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
      {!products?.length && (
        <span className="text-center text-white col-span-full">
          No hay productos disponibles
        </span>
      )}
    </div>
  );
};

export default ProductListLanding;
