"use client";
import React, { useState } from "react"
import Button from "@/app/components/button/button"
import Modal from "../confirModal/confirmModal";
import { useAuth } from "@/app/context/authcontext";
import { useCartContext } from "@/app/context/cartcontext";
import { postOrders } from "@/app/helpers/servicies/orders";
import { toast } from "react-toastify";
import { Router } from "next/router";
import { routes } from "@/app/helpers/routes";
import { useRouter } from "next/navigation";

const CreateOrder = ()=> {
    const { token, user } = useAuth();
    const { cart, resetCart } = useCartContext();
const router = useRouter();

    const [isOpen, setIsOpen] = useState<boolean>(false);

    const isClose = ()=> setIsOpen(false);
    const onOpen = ()=> setIsOpen(true);
    const handleOrder= async() =>{
        try{
const payload: CreateOrderDto = {
products: cart?.map(product => product.id!) || [],

userId: user?.id!,
}
const res = await postOrders(token!,payload)
if (!res || res?.error){
   return toast.error("Ocurrio un error")
}
toast.success(`Orden #${res.id} creada con exito`)
resetCart();
setTimeout(()=> {
    router.push(routes.profile)
},1000)

        }catch(e){
            console.warn("Error creat order",(e as Error)?.message);
            toast.error("ocurrio un error al generar la orden");
        }
    };
    return <>
    <Button label="Crear Orden" onClick={onOpen} />
    <Modal isOpen={isOpen} onClose={isClose}>
        <div>
            <div>
                ¿Estas seguro que deseas crear una orden ? 
            </div>
            <div>
                <Button label="Confirmar Orden" onClick={handleOrder}/>
                <Button label="Cancelar Orden" onClick={isClose}/>
            </div>
        </div>
    </Modal>
    </> 
}
export default CreateOrder