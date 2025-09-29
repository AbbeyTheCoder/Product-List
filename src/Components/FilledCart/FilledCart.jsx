import React from "react";
import { useContext } from "react";
import {
  ProductsContext,
  OrderContext,
  TotalProductsContext,
  TotalPriceContext,
} from "../../App";
import filledCardStyle from "/FilledCart.module.css";

const FilledCart = () => {
  const products = useContext(ProductsContext);
  const [order, setOrder] = useContext(OrderContext);
  const [_, setTotalPrice] = useContext(TotalPriceContext);
  const totalProducts = useContext(TotalProductsContext);

  const handleCancelProduct = (id) => {
    totalProducts.current -= order[id].count;
    const { [id]: _, ...rest } = order;
    setOrder(rest);
  };

  return (
    <div className={filledCardStyle.filled_cart} aria-live="polite">
      {products.map((product, idx) => {
        return (
          product.name == order[idx]?.productName && (
            // Ordered Product Details
            <div key={idx} className={filledCardStyle.product_container}>
              {/* Product Description */}
              <div>
                <h4>{order[idx].productName}</h4>
                <div className={filledCardStyle.numbers}>
                  <span>{order[idx].count}x</span>
                  <span>@{order[idx].productPrice.toFixed(2)}</span>
                  <span>
                    ${(order[idx].productPrice * order[idx].count).toFixed(2)}
                  </span>
                </div>
              </div>
              {/* Cancel Button */}
              <button
                className={filledCardStyle.button}
                onClick={() => {
                  handleCancelProduct(idx);
                  setTotalPrice(
                    (prevTotal) =>
                      prevTotal - order[idx].productPrice * order[idx].count
                  );
                }}
                aria-label="Remove this product from your cart"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  height="10"
                  fill="none"
                  viewBox="0 0 10 10"
                >
                  <path
                    fill="#CAAFA7"
                    d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"
                  />
                </svg>
              </button>
            </div>
          )
        );
      })}
    </div>
  );
};

export default FilledCart;
