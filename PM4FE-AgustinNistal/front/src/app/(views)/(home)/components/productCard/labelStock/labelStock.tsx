import React, { FC } from "react";


interface LabelStockProps {
  stock: number;
}

const LabelStock: FC<LabelStockProps> = ({ stock }) => {
    return (
<span
  className={`inline-block p-1 px-2 text-sm font-medium text-gray-800 rounded ${
    stock <= 3 ? 'bg-green-500 text-white' : 'bg-gray-200'
  }`}
>
  {stock} disponibles
</span>

    );
};

export default LabelStock;
