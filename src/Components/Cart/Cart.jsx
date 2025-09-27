import React, { useContext } from "react";
import emptyCart from "/images/illustration-empty-cart.svg";
import cancelProduct from "/images/icon-remove-item.svg";
import cartStyle from "/Cart.module.css";
import { ProductsContext, OrderContext } from "../../App";

const Cart = () => {
  const products = useContext(ProductsContext);
  const [order, setOrder] = useContext(OrderContext);

  const handleCancelProduct = (id) => {
    const { [id]: _, ...rest } = order;
    setOrder(rest);
  };

  return (
    <section className={cartStyle.cart_container}>
      {Object.values(order).length ? (
        // FILLED CART
        <div className={cartStyle.filled_cart}>
          {products.map((product, idx) => {
            return (
              product.name == order[idx]?.productName && (
                // Ordered Product Details
                <div key={idx}>
                  {/* Product Description */}
                  <div className={cartStyle.product_description}>
                    <h4>{order[idx].productName}</h4>
                    <div>
                      <span>{order[idx].count}x</span>
                      <span>@{order[idx].productPrice}</span>
                      <span>${order[idx].productPrice * order[idx].count}</span>
                    </div>
                  </div>
                  {/* Cancel Button */}
                  <button
                    onClick={() => {
                      handleCancelProduct(idx);
                    }}
                  >
                    <img
                      src={cancelProduct}
                      alt="Remove All Product of this type From Cart"
                    />
                  </button>
                </div>
              )
            );
          })}
        </div>
      ) : (
        // EMPTY CART
        <div className={cartStyle.empty_cart}>
          <h3>Your Cart (0)</h3>
          <img src={emptyCart} alt="No Product in the Cart" />
          <p>Your added items will appear here</p>
        </div>
      )}
    </section>
  );
};

export default Cart;
