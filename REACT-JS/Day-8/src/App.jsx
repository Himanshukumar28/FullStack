//import React from 'react'

const App = () => {
  let count = 0;
  function handleMouseEnter(){
    console.log("Mouse Enter Event chal gya");
  }
  function handleMouseLeave(){
    console.log("Mouse Leave Event chal gya");
  }
  function handleName(e){
    console.log("typing something");
    
  }
  function handelSubmit(e){
    e.preventDefault();
    console.log("Form Submitted");
    
  }

  return (
    <div 
    className="container"
    onMouseEnter={handleMouseEnter}
    onMouseLevel={handleMouseLeave}
    ></div>

    
  )
}

export default App
