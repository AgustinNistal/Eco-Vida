'use server';

import axios from "axios";

const axiosApiBack = axios.create({
  baseURL: process.env.API_URL, 
  });

export const getProducts = async () => {
  try {
    const res = await axiosApiBack.get('/products');
   if (!res.data || !Array.isArray(res.data)) {
  console.warn('No se encontraron productos ');
  return [];
}

    return res.data;
  } catch (error) {
    console.warn('Error al obtener los productos:', error?.message);
    return [];
  }
};

export const getProductById = async (id:string) : Promise<IProduct | null> => {
  try {
    const res = await axiosApiBack.get('/products/' + id);
   if (!res.data) {
  console.warn('No se encontro el producto ');
  return null;
}

    return res.data;
  } catch (error) {
    console.warn('Error al obtener el producto:', error?.message);
    return null;
  }
};