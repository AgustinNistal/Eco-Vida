import React from "react";
import ProductCard from "../productCard/productCard";
interface ProductslistProps {
  products: IProduct[];
}
const ProductList: React.FC<ProductslistProps> = ({products}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-[1200px]">
          {products?.map((product) => (
        <ProductCard key={product.id} {...product} />
          ))}
          {!products?.length && <span className="text-center text-white col-span-full">No hay productos disponibles</span>}
        </div>
  );
};

export default ProductList;

