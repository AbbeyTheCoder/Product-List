import React from "react";
import productCardStyle from "/ProductCard.module.css";

const ProductCard = ({ product }) => {
  return (
    <div>
      <picture className={productCardStyle.product_img}>
        <source
          media="(min-width: 48rem)"
          srcSet={product.image.desktop}
          sizes=""
        />
        <source
          media="(min-width: 30rem)"
          srcSet={product.image.tablet}
          sizes=""
        />
        <source
          media="(min-width: 2rem)"
          srcSet={product.image.mobile}
          sizes=""
        />
        <img src={product.image.mobile} alt={product.name} />
      </picture>
    </div>
  );
};

export default ProductCard;
