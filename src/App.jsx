import React from 'react'

const App = () => {
  return (
    <div className='bg-slate-900 text-white h-screen w-screen'>
      <form className='flex justify-between items-start p-10' action="Hello world" placeholder="Enter your name">
        <div className='flex gap-4 w-1/2 items-start flex-col'>
          <input type="text" name="name" id="name" placeholder='Enter your name' className='bg-slate-800 text-white px-4 w-full font-medium py-2 border-2 outline-none rounded' />
          <textarea name="message" id="message" cols="30" rows="10" placeholder='Enter your message' className='bg-slate-800 text-white px-4 w-full font-medium py-2 border-2 outline-none rounded'></textarea>
          <button type="submit" className=' text-3xl bg-blue-500 text-black w-full outline-none rounded-md px-5 py-2 hover:bg-blue-600'>Submit</button>
        </div>
      </form>
    </div>
  )
}

export default App
