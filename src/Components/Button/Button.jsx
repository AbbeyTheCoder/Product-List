import React, { useContext } from "react";
import {
  ProductsContext,
  OrderContext,
  TotalProductsContext,
  TotalPriceContext,
} from "../../App";
import buttonStyle from "/Button.module.css";
import cartImg from "/images/icon-add-to-cart.svg";

const Button = ({ id }) => {
  const products = useContext(ProductsContext);
  const [order, setOrder] = useContext(OrderContext);
  const [_, setTotalPrice] = useContext(TotalPriceContext);
  const totalProducts = useContext(TotalProductsContext);

  const increaseTotalPrice = (id) => {
    setTotalPrice((prevTotal) => prevTotal + products[id].price);
  };

  const decreaseTotalPrice = (id) => {
    setTotalPrice((prevTotal) => prevTotal - products[id].price);
  };

  const handleAddToCart = (id) => {
    const newOrder = {
      [id]: {
        count: (order[id]?.count || 0) + 1,
        productName: products[id].name,
        productCategory: products[id].category,
        productPrice: products[id].price,
      },
    };
    setOrder((prevOrder) => ({ ...prevOrder, ...newOrder }));
    increaseTotalPrice(id);
    totalProducts.current += 1;
  };

  const handleRemoveFromCart = (id) => {
    totalProducts.current -= 1;

    const newOrder = {
      [id]: {
        count: (order[id]?.count || 0) - 1,
        productName: products[id].name,
        productCategory: products[id].category,
        productPrice: products[id].price,
      },
    };

    if (newOrder[id].count <= 0) {
      const { [id]: _, ...rest } = order;
      setOrder(() => rest);
      decreaseTotalPrice(id);
      return;
    }

    setOrder((prevOrder) => ({ ...prevOrder, ...newOrder }));
    decreaseTotalPrice(id);
  };

  return (
    <div id={id}>
      {order[id] ? (
        <div className={buttonStyle.counter}>
          {/* Minus Icon */}
          <button
            id={"minus" + id}
            onClick={() => {
              handleRemoveFromCart(id);
            }}
            aria-label="Remove one of this product to your cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              fill="none"
              viewBox="0 0 10 2"
              aria-labelledby={"minus" + id}
            >
              <path fill="#fff" d="M0 .375h10v1.25H0V.375Z" />
            </svg>
          </button>

          <span>{order[id]?.count || "0"}</span>
          {/* Plus Icon */}
          <button
            id={"add" + id}
            onClick={() => {
              handleAddToCart(id);
            }}
            aria-label="Add this product to your cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              fill="none"
              viewBox="0 0 10 10"
              aria-labelledby={"add" + id}
            >
              <path
                fill="#fff"
                d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"
              />
            </svg>
          </button>
        </div>
      ) : (
        <button
          className={buttonStyle.button}
          onClick={() => {
            handleAddToCart(id);
          }}
          aria-label="Add this product to your cart"
        >
          <img src={cartImg} alt="Add Product to Your Cart" />
          <span>Add to Cart</span>
        </button>
      )}
    </div>
  );
};

export default Button;
