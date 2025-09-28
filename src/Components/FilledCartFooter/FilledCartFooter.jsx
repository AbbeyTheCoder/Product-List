import React from "react";
import filledCartFooterStyle from "/FilledCartFooter.module.css";
import carbonNeutralImg from "/images/icon-carbon-neutral.svg";

const FilledCartFooter = () => {
  return (
    <div className={filledCartFooterStyle.filled_cart_footer}>
      <div>
        <img src={carbonNeutralImg} alt="" />
        <p>Carbon Neutral Delivery</p>
      </div>
      <button>Confirm Order</button>
    </div>
  );
};

export default FilledCartFooter;
