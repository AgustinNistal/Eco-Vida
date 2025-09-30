  "use client";
import React from "react";
import { useCartContext } from "@/app/context/cartcontext";
import ProductCardCart from "@/app/(views)/(home)/components/cartCard/cartCard"
  
  const ProductCartList = ()=> {
    const { cart, priceTotal,  } = useCartContext();
    return (
  cart?.length === 0 ? (
    <p className="mb-4 text-center text-gray-500">
      Tu carrito está vacío 🛒
    </p>
  ) : (
    <>
      <ul className="mb-4 divide-y divide-gray-100">
        {cart.map((product) =>
          product?.id ? (
            <ProductCardCart key={product.id} product={product} />
          ) : null
        )}
      </ul>

      <div className="flex justify-between pt-4 text-lg border-t border-gray-100">
        <span className="m-2 font-boldonse">Total</span>
        <span className="font-boldonse">${priceTotal?.() ?? 0}</span>
      </div>
   {
    priceTotal?.() ?? 0 > 100000 ?  (<p>Envio Gratis</p>) : (<p>envio bajo carog del cliente </p>)
   }


    </>
  )
);

  };
  export default ProductCartList
  
  
  
  
  