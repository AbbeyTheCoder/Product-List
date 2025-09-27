import "./App.css";
import ProductList from "./Components/ProductList/ProductList";
import Cart from "./Components/Cart/Cart";
import React, { createContext, useEffect, useState } from "react";

const ProductsContext = createContext();
const OrderContext = createContext();

const App = () => {
  const [data, setData] = useState([]);
  const order = useState({});

  useEffect(() => {
    fetch("/data.json")
      .then((res) => {
        return res.json();
      })
      .then((d) => {
        setData(d);
      });
  });

  return (
    <ProductsContext value={data}>
      <OrderContext value={order}>
        <div>
          <h1>Desert</h1>
          <ProductList />
          <Cart />
        </div>
      </OrderContext>
    </ProductsContext>
  );
};

export { ProductsContext, OrderContext };
export default App;
