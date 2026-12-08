import React from 'react'

// Form handling in React can be done using controlled components, where the form data is handled by the component's state. Here's an example of a simple form handling in React
const App = () => {
  const submitHandler = (e) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log('form Submitted');
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input type="text" placeholder="Enter your name" />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
