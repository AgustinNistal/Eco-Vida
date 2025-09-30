"use server"

import axios from "axios";

const axiosApiBack = axios.create({
  baseURL: process.env.API_URL, 
  });

   export const postOrders = async (token: string, body: CreateOrderDto)=> {
    try {
        const res = await axiosApiBack.post("/orders", body, {
            headers: {
                Authorization: token,
            },
        });
        if(!res.data ) {
            console.warn("Invalid Posting Order", res.data);
            return{
                message: "Order not Created",
                eror: res?.data || "Ocurrio un Errror"
            };
        }
        return res.data;
    } catch (e) {
        if(e instanceof Error) {
            console.warn("Error Posting Order", e?.message)
        }
        return{
                message: "Order not Created",
                eror: e?.message || "Ocurrio un Errror"
            };
    }
    return null;
   };

    export const getUserOrders = async(token: string)=> {
 try {
    const res = await axiosApiBack.get('/users/orders',  {
            headers: {
                Authorization: token,
            },
        });
   if (!res.data || !Array.isArray(res.data)) {
  console.warn('invalid orders data format');
  return [];
}

    return res.data;
  } catch (error) {
    console.warn('Error al obtener las ordenes', error?.message);
    return [];
  }
   }