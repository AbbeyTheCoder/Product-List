import React from "react";
import productInfoStyle from "/ProductInfo.module.css";

const ProductInfo = ({ product }) => {
  return (
    <div className={productInfoStyle.product_info}>
      <p className={productInfoStyle.product_category}>{product.category}</p>
      <p className={productInfoStyle.product_name}>{product.name}</p>
      <p className={productInfoStyle.product_price}>
        ${product.price.toFixed(2)}
      </p>
    </div>
  );
};

export default ProductInfo;
