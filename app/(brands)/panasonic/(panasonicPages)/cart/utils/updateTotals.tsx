import { useCallback } from "react";
import { useCartForm } from "../hooks/CartHook";
export const updateTotals = () => {
  const { setTotals } = useCartForm();
  const updateTotalsFunction = useCallback(
    (amount: number, productId: string) => {
      // console.log(productId);

      setTotals((prevTotals) => {
        const exists = prevTotals.find((item) => item.productId === productId);
        if (exists) {
          return prevTotals.map((item) =>
            item.productId === productId ? { ...item, total: amount } : item,
          );
        }

        return [...prevTotals, { productId, total: amount }];
      });
    },
    [setTotals],
  );
  return {
    updateTotalsFunction,
  };
};
