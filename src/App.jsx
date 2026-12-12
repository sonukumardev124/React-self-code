
import React from 'react'

const App = () => {

  const submithandler = (e) => {
    e.preventDefault()
    console.log("Form submitted")
  }

  return (
    <div className='bg-slate-900 text-white h-screen w-screen'>
      <form className='flex bg-amber-700 justify-between items-start p-10'>
        <div className='flex bg-red-500  gap-4 w-1/2 items-start flex-col'>
          <input type="text" name="name" id="name" placeholder='Enter your name' className='bg-slate-800 text-white px-4 w-full font-medium py-2 border-2 outline-none rounded' />
          <textarea name="message" id="message" cols="30" rows="10" placeholder='Enter your message' className='bg-slate-800 text-white px-4 w-full font-medium py-2 border-2 outline-none rounded' ></textarea>
          <button type="submit" className='text-3xl bg-blue-500 text-black w-full outline-none rounded-md px-5 py-2 hover:bg-blue-600' >Submit</button>
        </div>
        <img className='w-1/2 h-auto' src="https://i.pinimg.com/736x/ca/35/0c/ca350c0b78d70ccbf9a53de5ee938eb9.jpg" alt="" />
      </form>
    </div>
  )
}

export default App