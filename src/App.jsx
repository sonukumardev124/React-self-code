import React, { useState } from 'react'

// useState Hook 

const App = () => {

  const [count, setCount] = useState(0)
  function increaseCount() {
    setCount(count + 1)
  }
  function decreaseCount() {
    if (count > 0) {
      setCount(count - 1)
    }
  }
  function resetCount() {
    setCount(0)
  }
  function jump5number() {
    setCount(count + 5)
  }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increaseCount}>Increase</button>
      <button onClick={decreaseCount}>Decrease</button>
      <button onClick={jump5number}>Jump 5</button>
      <button onClick={resetCount}>Reset</button>
    </div>
  )
}

export default App
