import React from "react";
import { TotalPriceContext } from "../../App";
import { useContext } from "react";
import totalPriceStyle from "/TotalPrice.module.css";

const TotalPrice = () => {
  const [totalPrice, _] = useContext(TotalPriceContext);

  return (
    <div className={totalPriceStyle.container}>
      <p>Order Total</p>
      <strong>${totalPrice.toFixed(2)}</strong>
    </div>
  );
};

export default TotalPrice;
