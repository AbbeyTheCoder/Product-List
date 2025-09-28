import React, { useContext } from "react";
import checkoutImg from "/images/icon-order-confirmed.svg";
import { ProductsContext, OrderContext } from "../../App";
import TotalPrice from "../Total Price/TotalPrice";

const Receipt = () => {
  const products = useContext(ProductsContext);
  const [order, _] = useContext(OrderContext);

  return (
    <div>
      <img src={checkoutImg} alt="Checkout" />
      <>
        <h3>Order Confirmed</h3>
        <p>We hope you enjoy your food!</p>
      </>
      {products.map((product, idx) => {
        return (
          product.name == order[idx]?.productName && (
            <div key={idx}>
              <img src={product.image.thumbnail} alt={product.name} />
              <div>
                <h5>{product.name}</h5>
                <p>
                  <span>{order[idx].count}x</span>
                  <span>{product.price.toFixed(2)}</span>
                </p>
                <p>${(product.price * order[idx].count).toFixed(2)}</p>
              </div>
            </div>
          )
        );
      })}
      <TotalPrice />
    </div>
  );
};

export default Receipt;
