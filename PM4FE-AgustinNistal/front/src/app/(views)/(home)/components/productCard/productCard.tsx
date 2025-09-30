"use client";
import React, { FC } from 'react';
import LabelStock from './labelStock/labelStock';
import { useRouter } from 'next/navigation';
import { routes } from '@/app/helpers/routes';
import ButtonAddToCart from './ButtonAddToCart';

const ProductCard: FC<IProduct> = ({
    id,
    description,
    image,
    name,
    price,
    stock
}) => {
    const router = useRouter();
const handleClick = () => {
  router.push(`${routes.productDetail}/${id}/${name}`);
};
const product = { id, description, image, name, price, stock };



    return (
    <div className="w-full md:max-w-sm bg-white shadow-[rgba(0,0,0,0.35)_0px_5px_15px] rounded-lg flex align-center flex-col justify-center "
>
    <a href="#">
        <img
            className="object-cover h-48 p-8 mx-auto rounded-t-lg cursor-default w-88"
            src={image || "/docs/images/products/apple-watch.png"}
            alt={name || "product image"}
        />
    </a>
    <div className="px-5 pb-5" onClick={handleClick}>
        <a href="#">
            <h5 className="my-3 tracking-wide text-center text-gray-900 font-boldonse"> {name || "Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport"}</h5>
        </a>
        <p className='mb-5 text-center text-green-600 font-chilanka'>{description || "Eco-friendly product"}</p>
        <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex items-center w-full justify-evenly">
                <span className="tracking-widest text-gray-900 font-boldonse dark:text-white">${price || "$599"}</span>
                <LabelStock stock={stock} />
            </div>
            <div className="flex justify-center w-full">
            </div>
        </div>
    </div>
    <div className="flex justify-center align-center">
               <ButtonAddToCart product={ product } />
    </div>
</div>
);
}
export default ProductCard;