import React from "react";
import ProductCard from "./ProductCard";
const ProductList = () => {
  return (
    <div>
      {/* <h1>ProductList</h1> */}
      <ProductCard name={"Iphone-14"} price={59000} />
      <ProductCard name={"Boat Stone650"} price={2000} />
      <ProductCard name={" Asus Laptop"} price={65000} />
    </div>
  );
};

export default ProductList;