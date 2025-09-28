import React from "react";
import { TotalPriceContext } from "../../App";
import { useContext } from "react";

const TotalPrice = () => {
  const [totalPrice, _] = useContext(TotalPriceContext);

  return (
    <div>
      <p>Order Total</p>
      <p>${totalPrice.toFixed(2)}</p>
    </div>
  );
};

export default TotalPrice;
