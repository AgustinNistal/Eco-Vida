"use client";
import { useCartContext } from "@/app/context/cartcontext";
import React from "react";

interface Props {
  product: Partial<IProduct>;
}

const ProductCartCard: React.FC<Props> = ({ product }) => {
  const { removeFromCart } = useCartContext();

  if (!product) return null;

  return (
    <li key={product.id} className="flex items-center gap-3 p-3 mb-4 bg-white rounded-lg">
  <img
    src={product.image}
    alt={product.name}
    className="object-cover w-20 h-20 rounded-lg"
  />
  
  <div className="flex items-center justify-between flex-1">
    {/* Nombre del producto */}
    <div>
      <h3 className="m-0 text-xl font-bold font-chilanka">{product.name}</h3>
    </div>

    {/* Precio y botón */}
    <div className="flex items-center gap-4">
      <span className="text-lg tracking-widest text-gray-900 font-boldonse">
        ${product.price}
      </span>
      <button
        className="px-3 py-2 text-white bg-red-500 rounded-lg font-boldonse hover:bg-red-600"
        onClick={() => removeFromCart(product.id || 0)}
      >
        Borrar
      </button>
    </div>
  </div>
</li>
  );
};

export default ProductCartCard;
