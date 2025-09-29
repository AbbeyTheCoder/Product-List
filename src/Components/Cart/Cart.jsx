import React, { useContext } from "react";
import cartStyle from "/Cart.module.css";
import { OrderContext } from "../../App";
import FilledCartFooter from "../FilledCartFooter/FilledCartFooter";
import TotalPrice from "../Total Price/TotalPrice";
import FilledCart from "../FilledCart/FilledCart";
import EmptyCart from "../EmptyCart/EmptyCart";

const Cart = () => {
  const [order, _] = useContext(OrderContext);

  return (
    <section className={cartStyle.cart_container}>
      <h2>Your Cart ({Object.keys(order).length})</h2>

      {Object.values(order).length ? (
        // PRODUCTS FILLED CART
        <div>
          <div>
            <FilledCart />
            <TotalPrice />
          </div>
          <FilledCartFooter />
        </div>
      ) : (
        // EMPTY CART
        <EmptyCart />
      )}
    </section>
  );
};

export default Cart;
