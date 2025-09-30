"use client";
import Button from "@/app/components/button/button";
import { useAuth } from "@/app/context/authcontext";
import { useCartContext } from "@/app/context/cartcontext";
import { routes } from "@/app/helpers/routes";
import Link from "next/link";
import React, { FC } from "react";

interface Props {
  product: IProduct;
}

const ButtonAddToCart: FC<Props> = ({ product }) => {
  const { isAuth } = useAuth();
  const { addToCart, isProductInCart } = useCartContext();


  const isOnCart = isProductInCart(product.id ?? -1);


  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    console.log("Producto que llega al botón:", product);

    addToCart(product);
  };



  if (!isAuth) {
    return (
      <div className="flex flex-col justify-center m-3 font-chilanka align-center">
        <p>
          Por favor,{" "}
          <Link
            href={routes.logIn}
            className="justify-center text-xs text-green-800 font-boldonse hover:underline align-center text-wrap"
          >
            inicia sesión
          </Link>{" "}
          para agregar productos al carrito.
        </p>
      </div>
    );
  }

  return (<>
  
  <Button
    label={isOnCart ? "Producto Agregado" : "Agregar al Carrito"}
    variant={isOnCart ? "secondary" : "primary"}
    onClick={(e) => {
      if (!isOnCart) {
        handleAddToCart(e);
      }
    }}
    disabled={isOnCart}
  />
  </>
);

};

export default ButtonAddToCart;