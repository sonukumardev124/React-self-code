import React, {useState} from 'react'
//  Use state Hook

const App = () => {

  const [num, setNum] = useState(0)
  function changeNum() {
    setNum(num + 1)
  }
  return (
    <div>
      <h1>Value of num is {num}</h1>
      <button onClick={changeNum}>click</button>
    </div>
  )
}

export default App
