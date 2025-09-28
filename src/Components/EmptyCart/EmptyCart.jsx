import React from "react";
import emptyCart from "/images/illustration-empty-cart.svg";

const EmptyCart = () => {
  return (
    <div>
      <img src={emptyCart} alt="No Product in the Cart" />
      <p>Your added items will appear here</p>
    </div>
  );
};

export default EmptyCart;
