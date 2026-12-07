import React from 'react'
// this section is only for that how to install tailwind css and configurate with vite
// and a little bit practice of  css..
const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4" >
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
        <h1 className="text-2xl font-bold text-center text-gray-700 dark:text-white">Your Name</h1>
        <p className="text-sm text-center text-gray-500 mt-2">B.Tech CSE Student</p>

        <div className='grid grid-cols-3 gap-4 mt-6 text-center '>
          <div className='bg-blue-500 text-white py-2 rounded'>HTML</div>
          <div className='bg-blue-500 text-white py-2 rounded'>CSS</div>
          <div className='bg-blue-500 text-white py-2 rounded'>JS</div>
        </div>

        <div className='flex flex-col md:flex-row justify-between items-center gap-4 mt-6'>
          <button className='bg-blue-500 w-full md:w-1/2  hover:bg-blue-700 focus:ring-2 active:scale-95 text-white font-bold  px-4 py-2 rounded-lg shadow-md '>
            Follow
          </button>
          <button className='w-full md:w-1/2 border-2 border-red-400 text-red-400 hover:bg-red-400 hover:text-white px-4 py-2 rounded-full '>
            Message
          </button>
        </div>
      </div>
    </div>
  )
}

export default App