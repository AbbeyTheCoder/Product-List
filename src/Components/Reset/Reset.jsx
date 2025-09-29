import React, { useContext } from "react";
import {
  OrderContext,
  ModalContext,
  TotalProductsContext,
  TotalPriceContext,
} from "../../App";
import filledCartFooterStyle from "/FilledCartFooter.module.css";

const Reset = () => {
  const [_, setOrder] = useContext(OrderContext);
  const [__, setTotalPrice] = useContext(TotalPriceContext);
  const dialogRef = useContext(ModalContext);
  const totalProducts = useContext(TotalProductsContext);

  const handleReset = () => {
    dialogRef.current.close();
    setOrder({});
    setTotalPrice(0);
    totalProducts.current = 0;
  };

  return (
    <button onClick={handleReset} className={filledCartFooterStyle.button}>
      Start New Order
    </button>
  );
};

export default Reset;
