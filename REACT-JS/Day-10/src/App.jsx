import React from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
const App = () => {
  const[card,setcart]
  return (
    <div>
      <Header />
      <ProductList />
      <Cart />
    </div>
  );
};

export default App;