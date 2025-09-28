import "./App.css";
import ProductList from "./Components/ProductList/ProductList";
import Cart from "./Components/Cart/Cart";
import Receipt from "./Components/Receipt/Receipt";
import React, { createContext, useEffect, useState } from "react";

const ProductsContext = createContext();
const OrderContext = createContext();
const TotalPriceContext = createContext();

const App = () => {
  const [data, setData] = useState([]);
  const order = useState({});
  const totalPrice = useState(0);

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
    <ProductsContext.Provider value={data}>
      <OrderContext.Provider value={order}>
        <TotalPriceContext.Provider value={totalPrice}>
          <div>
            <h1>Desert</h1>
            <ProductList />
            <Cart />
            <Receipt />
          </div>
        </TotalPriceContext.Provider>
      </OrderContext.Provider>
    </ProductsContext.Provider>
  );
};

export { ProductsContext, OrderContext, TotalPriceContext };
export default App;
