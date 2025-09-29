import React, { useContext } from "react";
import ProductCard from "../ProductCard/ProductCard";
import Button from "../Button/Button";
import ProductInfo from "../ProductInfo/ProductInfo";
import { ProductsContext, OrderContext } from "../../App";
import productListStyle from "/ProductList.module.css";

const ProductList = () => {
  const products = useContext(ProductsContext);
  return (
    <main className={productListStyle.main}>
      {products.map((product, idx) => {
        return (
          <div key={idx} className={productListStyle.product}>
            <div className={productListStyle.top}>
              <ProductCard product={product} />
              <Button id={idx} />
            </div>
            <ProductInfo product={product} />
          </div>
        );
      })}
    </main>
  );
};

export default ProductList;
