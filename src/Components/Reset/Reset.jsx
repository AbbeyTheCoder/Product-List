import React, { useContext } from "react";
import { OrderContext, ModalContext } from "../../App";

const Reset = () => {
  const style = {
    width: "100%",
    borderRadius: "50px",
    border: "solid thin var(--Rose-500)",
    padding: "10px",
    backgroundColor: "var(--Red)",
    color: "var(--Rose-50)",
  };

  const [_, setOrder] = useContext(OrderContext);
  const dialogRef = useContext(ModalContext);
  const handleReset = () => {
    dialogRef.current.close();
    setOrder({});
  };

  return (
    <button onClick={handleReset} style={style}>
      Start New Order
    </button>
  );
};

export default Reset;
