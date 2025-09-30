"use client";
import { useAuth } from "@/app/context/authcontext";
import { getUserOrders } from "@/app/helpers/servicies/orders";
import { Loader } from "lucide-react";
import React, { useEffect, useState } from "react";

const OrdersCard = ()=> {
const [orders, setOrders] = useState<IOrder[] | null>();
const [loading, setLoading] = useState<boolean | null>();
const {token} = useAuth();
useEffect(()=> {
    const request = async () => {
        try{
            setLoading(true)
setOrders(await getUserOrders(token!));
        }catch(e){
console.warn("error fetching order");
setOrders([]);
        } finally{
            setLoading(false)
        }
    };
    request()
}, []);
if(loading) {
    return <Loader/>;
}


    return (<>
      {orders?.length === 0 ? (
      <div className="text-xl text-white font-boldonse">No hay órdenes.</div>
      ) : (
      <ul className="space-y-6 ">
        {orders?.map((order) => {
        const totalPrice = order.products.reduce((sum, product) => sum + product.price, 0);
        return (
          <li key={order.id} className="p-6 rounded-lg shadow-md bg-gray-700/50">
          
          <div>
            <strong className="text-2xl font-bold text-white underline font-chilanka">Productos:</strong>
              <p>envio:</p>
               {totalPrice  > 100000 ?  (<strong>Envio Gratis</strong>) : (<strong>envio bajo carog del cliente </strong>)}
            <ul className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2 md:grid-cols-3 justify-items-center">
            {order.products.map((product) => (
              <li
              key={product.id}
              className="flex flex-col items-center w-64 p-3 bg-white rounded-lg shadow"
              >
               <div className="flex items-center justify-center my-4 overflow-hidden w-28 h-28">
  <img
    src={product.image}
    alt={product.name}
    className="object-cover w-full h-full rounded shadow-sm"
  />
</div>
              <div className="my-3 text-xs text-center text-green-800 font-boldonse">{product.name}</div>
            
              <div className="text-sm text-gray-700 font-chilanka">Precio: ${product.price}</div>
              <div className="text-sm text-gray-700 font-chilanka">Stock: {product.stock}</div>
              </li>
            ))}
            </ul>
          </div>
          <div className="flex flex-row flex-wrap justify-center gap-4 p-4 m-4 text-xl tracking-wide text-green-800 bg-white rounded-lg font-chilanka">
            <div><strong className="text-xs tracking-wide text-gray-800 font-boldonse">ID:</strong> {order.id}</div>
            <div><strong className="text-xs tracking-wide text-gray-800 font-boldonse">Estado:</strong> {order.status}</div>
            <div><strong className="text-xs tracking-wide text-gray-800 font-boldonse">Fecha:</strong> {new Date(order.date).toLocaleDateString()}</div>
            <div><strong className="text-xs tracking-wide text-gray-800 font-boldonse">Precio total:</strong> ${totalPrice}</div>
          </div>
          </li>
        );
      })}
      </ul>
      )}
    </>



    )
}
export default OrdersCard