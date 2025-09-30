
import React from "react";

import CreateOrder from "../(home)/components/createOrderBotton/createOrder";
import ProductCartList from "../(home)/components/productsCartList/productsCartList";

const CartPage = () => {
  


  return (<>
      <h1 className="mb-4 text-3xl tracking-widest text-center text-green-800 font-boldonse">Carrito</h1>
    <div className="w-full p-6 mx-auto my-8 rounded-lg shadow-sm bg-gray-700/50">
      <ProductCartList/>
<CreateOrder/>
    </div>
  </>
  );
};

export default CartPage;
