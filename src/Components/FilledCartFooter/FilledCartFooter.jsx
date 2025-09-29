import React, { useContext } from "react";
import filledCartFooterStyle from "/FilledCartFooter.module.css";
import carbonNeutralImg from "/images/icon-carbon-neutral.svg";
import { ModalContext } from "../../App";

const FilledCartFooter = () => {
  const dialogRef = useContext(ModalContext);

  const handleshowModal = () => {
    dialogRef.current.showModal();
  };

  return (
    <div className={filledCartFooterStyle.filled_cart_footer}>
      <div>
        <img
          src={carbonNeutralImg}
          alt="All of these products are carbon neutral"
        />
        <p>Carbon Neutral Delivery</p>
      </div>
      <button onClick={handleshowModal}>Confirm Order</button>
    </div>
  );
};

export default FilledCartFooter;
