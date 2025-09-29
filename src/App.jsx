import "./App.css";
import ProductList from "./Components/ProductList/ProductList";
import Cart from "./Components/Cart/Cart";
import Receipt from "./Components/Receipt/Receipt";
import React, { createContext, useEffect, useState, useRef } from "react";

const ProductsContext = createContext();
const OrderContext = createContext();
const TotalPriceContext = createContext();
const TotalProductsContext = createContext();
const ModalContext = createContext();

const App = () => {
  const [data, setData] = useState([]);
  const order = useState({});
  const totalPrice = useState(0);
  const totalProductsRef = useRef(0);
  const dialogRef = useRef();

  useEffect(() => {
    fetch("/data.json")
      .then((res) => {
        return res.json();
      })
      .then((d) => {
        setData(d);
      });
  }, []);

  return (
    <ProductsContext.Provider value={data}>
      <OrderContext.Provider value={order}>
        <TotalPriceContext.Provider value={totalPrice}>
          <ModalContext.Provider value={dialogRef}>
            <TotalProductsContext.Provider value={totalProductsRef}>
              <div id="main-page">
                <div>
                  <header>
                    <h1>Desserts</h1>
                  </header>
                  <ProductList />
                </div>
                <Cart />
                <Receipt />
              </div>
            </TotalProductsContext.Provider>
          </ModalContext.Provider>
        </TotalPriceContext.Provider>
      </OrderContext.Provider>
    </ProductsContext.Provider>
  );
};

export {
  ProductsContext,
  OrderContext,
  TotalPriceContext,
  TotalProductsContext,
  ModalContext,
};
export default App;
