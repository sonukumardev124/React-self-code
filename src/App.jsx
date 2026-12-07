import React from 'react'

const App = () => {
  function btnClick() {
    console.log('Button clicked')
  }
  return (
    <div>
      Hello React
      <button onClick={btnClick}>Click me</button>
    </div>
  )
}

export default App
