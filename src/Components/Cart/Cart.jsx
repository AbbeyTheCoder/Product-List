import React, { useContext } from "react";
import cartStyle from "/Cart.module.css";
import { OrderContext, TotalProductsContext } from "../../App";
import FilledCartFooter from "../FilledCartFooter/FilledCartFooter";
import TotalPrice from "../Total Price/TotalPrice";
import FilledCart from "../FilledCart/FilledCart";
import EmptyCart from "../EmptyCart/EmptyCart";

const Cart = () => {
  const [order, _] = useContext(OrderContext);
  const totalProducts = useContext(TotalProductsContext);

  return (
    <section className={cartStyle.cart_container}>
      <h2>Your Cart ({totalProducts.current})</h2>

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
