import React from "react";
import cancelProduct from "/images/icon-remove-item.svg";
import { useContext } from "react";
import { ProductsContext, OrderContext, TotalPriceContext } from "../../App";

const FilledCart = () => {
  const products = useContext(ProductsContext);
  const [order, setOrder] = useContext(OrderContext);
  const [_, setTotalPrice] = useContext(TotalPriceContext);

  const handleCancelProduct = (id) => {
    const { [id]: _, ...rest } = order;
    setOrder(rest);
  };

  return (
    <div>
      {products.map((product, idx) => {
        return (
          product.name == order[idx]?.productName && (
            // Ordered Product Details
            <div key={idx}>
              {/* Product Description */}
              <div>
                <h4>{order[idx].productName}</h4>
                <div>
                  <span>{order[idx].count}x</span>
                  <span>@{order[idx].productPrice.toFixed(2)}</span>
                  <span>
                    ${(order[idx].productPrice * order[idx].count).toFixed(2)}
                  </span>
                </div>
              </div>
              {/* Cancel Button */}
              <button
                onClick={() => {
                  handleCancelProduct(idx);
                  setTotalPrice(
                    (prevTotal) =>
                      prevTotal - order[idx].productPrice * order[idx].count
                  );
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
  );
};

export default FilledCart;
