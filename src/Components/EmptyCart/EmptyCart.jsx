import React from "react";
import emptyCart from "/images/illustration-empty-cart.svg";
import emptyCartStyle from "/EmptyCart.module.css";

const EmptyCart = () => {
  return (
    <div className={emptyCartStyle.container} aria-live="polite">
      <img src={emptyCart} alt="No Product in the Cart" />
      <strong className={emptyCartStyle.caption}>
        Your added items will appear here
      </strong>
    </div>
  );
};

export default EmptyCart;
