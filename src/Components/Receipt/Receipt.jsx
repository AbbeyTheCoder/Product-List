import React, { useContext } from "react";
import checkoutImg from "/images/icon-order-confirmed.svg";
import { ProductsContext, OrderContext, ModalContext } from "../../App";
import TotalPrice from "../Total Price/TotalPrice";
import Reset from "../Reset/Reset";
import receiptStyle from "/Receipt.module.css";

const Receipt = () => {
  const products = useContext(ProductsContext);
  const [order, _] = useContext(OrderContext);
  const dialogRef = useContext(ModalContext);

  return (
    <dialog className={receiptStyle.dialog} aria-live="polite" ref={dialogRef}>
      <div>
        <img src={checkoutImg} alt="Checkout" />
        <div className={receiptStyle.header}>
          <h1>Order Confirmed</h1>
          <p>We hope you enjoy your food!</p>
        </div>
        <div className={receiptStyle.products_container}>
          {products.map((product, idx) => {
            return (
              product.name == order[idx]?.productName && (
                <div key={idx} className={receiptStyle.product_container}>
                  <img src={product.image.thumbnail} alt={product.name} />
                  <div>
                    <h5>{product.name}</h5>
                    <p>
                      <span>{order[idx].count}x</span>
                      <span>@ {product.price.toFixed(2)}</span>
                    </p>
                  </div>
                  <p className={receiptStyle.product_total_price}>
                    ${(product.price * order[idx].count).toFixed(2)}
                  </p>
                </div>
              )
            );
          })}
          <TotalPrice />
        </div>
      </div>
      <Reset />
    </dialog>
  );
};

export default Receipt;
