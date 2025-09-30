
import { routes } from "@/app/helpers/routes";
import { redirect } from "next/navigation";
import React from "react";
import LabelStock from "../../(home)/components/productCard/labelStock/labelStock";
import Button from "@/app/components/button/button";
import { getProductById } from "@/app/helpers/servicies/products";
import ButtonAddToCart from "../../(home)/components/productCard/ButtonAddToCart";

export default async function Page({params, searchParams}: {
    params: Params<{ slug: string[]}>;
    searchParams: SearchParams;
}) {
    const { slug } = await params;
    const id = slug[0];
    // const [id, _ ] = slug;
    // const product = products.find((product) => product.id === Number(id));
    const product = await getProductById((id));
    if (!product){
        return redirect(routes.notFound);
    }
    return (
        <div className="w-full max-w-3xl flex flex-col items-center h-[80vh] bg-white rounded-xl shadow-md">
            {product.image && (
            <div className="flex items-center justify-center w-full mb-8 h-2/5">
                <img
                src={product.image}
                alt={product.name}
                className="object-contain w-full h-full max-w-md rounded-xl"
                style={{ aspectRatio: "1/1" }}
                />
            </div>
            )}
            <div className="flex flex-col items-center flex-1 w-full px-6 text-center justify-evenly">
            <div>
                <h1 className="mb-4 text-lg tracking-wider text-gray-900 font-boldonse drop-shadow">{product.name}</h1>
                <p className="mb-4 text-lg font-bold text-green-800 font-chilanka">{product.description}</p>
            </div>
            <div>
                <div className="flex items-center justify-center gap-4 mb-4">
                <div className="text-2xl text-gray-900 font-boldonse">${product.price}</div>
                <LabelStock stock={product.stock} />
                </div>
                <ButtonAddToCart product={product}/>
            </div>
            </div>
        </div>
        
    );
};
