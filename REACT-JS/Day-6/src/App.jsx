//import React from 'react'
import Card2 from "./Card2";
const App = () => {
  function getData(user){
    console.log(user);
  }

  const skills = ["HTML" , "CSS" , "JS" , "REACT"];
  return (
    <div className="parent">
      <Card2 
      name="Himasnhu"
      email="Himanshu@gmail.com"
      course= "MERN" 
      skills={skills} 
      getData= {getData}
      />
    </div>
  );
};

export default App;
