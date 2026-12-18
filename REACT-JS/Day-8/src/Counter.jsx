//import React from 'react'
import { useState } from "react";
const Counter = () => {
    let count = 0;

    function handleIncrement(){
        count++;
    }
    function handeleDecrement(){
        count--;
    }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handeleDecrement}>Decrement</button>
    </div>
  )
}

export default Counter
