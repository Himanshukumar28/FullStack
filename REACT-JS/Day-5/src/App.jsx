//import React from 'react'
import Card from './Components/Card'

const App = () => {
  return (
    <div className='parent'>
    <Card name="hello" email="hello@gmail.com" age={18} isActive={true}/>
    <Card name="Ritik" email="ritik@gmail.com" age={23} isActive={false}/>
    <Card name="Suraj" email="suraj@gmail.com" age={20} isActive={true}/>
    </div>
  )
}

export default App
