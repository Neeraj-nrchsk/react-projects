import { useState } from "react"


const App = () => {

  const [num, setNum] = useState(0);

  function changeNum() {
    setNum(num+1);
  }

  function decrease() {
    setNum(num-1);
  }

  return (
    <div className="h-screen w-full bg-gray-400 flex justify-content flex-col items-center p-4">
      <h1 className="text-red-800 font-bold text-2xl ">Change the Num!</h1>
      <h1 className="px-6 py-3 flex justify-center items-center text-8xl font-bold bg-blue-400 border h-40 w-64 m-4">{num}</h1>
      
      <div className="flex flex-row justify-center gap-10">
        <button onClick={changeNum} className="px-5 py-3 border  bg-black  text-white">Increase</button>
        <button onClick={decrease} className="px-5 py-3 border  bg-black  text-white">Decrease</button>
      </div>
    </div>
  )
}

export default App