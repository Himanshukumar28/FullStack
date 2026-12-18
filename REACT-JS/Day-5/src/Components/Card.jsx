//import React from 'react'

const Card = (props) => {
    //prop -> properties
    console.log(props);
    
    return (
  <>
    <div className="card">
    <h2>{props.name}</h2>
    <h2>{props.email}</h2>
    <h4>Age: {props.age}</h4>
    <button>{props.isActive ? "show Profile" : "Profile Locked"}</button>
    </div>

    <div>
        <button
          onClick={() => {
            props.greet("Ankit");
          }}
        >
          Greet
        </button>
      </div>
    </>
  )
}

export default Card
