import { iCart } from "@/app/lib/models/Cart";
import { iProduct } from "@/app/lib/models/Product";
import { TableCell, TableRow } from "@/components/ui/table";
import React, { useEffect, useState } from "react";

const CartItem = ({
  item,
  updateTotals,
}: {
  item: iCart;
  updateTotals: (amount: number, productId: string) => void;
}) => {
  const [product, setProduct] = useState<iProduct | null>(null);
  const [quantity, setQuantity] = useState(Number(item?.quantity));
  // console.log(item.productId);
  useEffect(() => {
    const fetchProduct = async () => {
      const params = new URLSearchParams();
      if (item.productId) params.append("id", String(item.productId));
      const response = await fetch(`/api/products?${params.toString()}`);
      try {
        const data = await response.json();

        if (response.status === 200) {
          setProduct(data.products[0]);
          // console.log(data.products[0]);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchProduct();
  }, [item]);

  useEffect(() => {
    updateTotals(
      quantity * Number(product?.dealerPrice),
      String(item.productId),
    );
  }, [quantity, product]);

  return (
    <TableRow className="bg-white border border-gray-100 rounded-lg group">
      {/* Image + (Name & Mobile Quantity) */}
      <TableCell className="py-6 md:py-4">
        <div className="flex items-center gap-4 md:gap-6">
          {/* Image stands alone */}
          <img
            className="w-20 h-20 md:w-24 md:h-24 object-contain bg-gray-50 border border-gray-100 rounded-xl flex-shrink-0"
            src={"panasonicAc.png"}
            alt={product?.title}
          />

          {/* Vertical Stack: Name & Mobile-Only Quantity */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col">
              <span className="font-semibold text-lg text-gray-900 leading-tight max-w-40 text-wrap">
                {product?.title}
              </span>
              <span className="text-sm text-gray-400 font-mono text-xs uppercase tracking-wider">
                {/* {product?.code} */}
              </span>
            </div>

            {/* Quantity Controls: Visible ONLY on Mobile */}
            <div className="flex items-center w-fit gap-1 rounded-lg md:hidden scale-90 origin-left">
              <button
                // onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-md active:bg-zinc-800"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                className="w-10 text-center bg-transparent font-semibold focus:outline-none"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-md active:bg-zinc-800"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </TableCell>

      {/* Quantity Cell: Desktop ONLY */}
      <TableCell className="hidden md:table-cell">
        <div className="flex items-center w-fit gap-1 rounded-lg">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 lg:h-10 flex items-center justify-center bg-black text-white rounded-md hover:bg-zinc-900 transition-colors"
          >
            -
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value) || 1)}
            className="w-10 text-center bg-transparent font-semibold focus:outline-none"
          />
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-md hover:bg-zinc-900 transition-colors"
          >
            +
          </button>
        </div>
      </TableCell>

      {/* Price Cell */}
      <TableCell className="text-right">
        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] font-bold uppercase text-gray-400 md:hidden">
            Subtotal
          </span>
          <span className="font-bold text-xl md:text-lg">
            #
            {(Number(product?.dealerPrice) * Number(quantity)).toLocaleString()}
          </span>
        </div>
      </TableCell>
    </TableRow>
  );
};

export default CartItem;
