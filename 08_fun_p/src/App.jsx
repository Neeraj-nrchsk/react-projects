// learning function calling in this section (08) , simple fun , arrow fun , with call without calling so on

import { useState } from "react";

function changefun(val) {
  console.log(val);
}



const App = () => {

  const [num, setNum] = useState("1");

  return (
    <>
    <div id='input' onChange={
      function(elem) {
        changefun(elem.target.value)
      }
    }>
      <input placeholder='Enter your name'></input>
    </div>
    <hr></hr>

    <div className="one" >
      
      <button id='btnRandom' onClick={() => setNum(Math.floor(Math.random() * 100) + 1)}>Get a random num</button>
      <h1 id='random'>{num}</h1>
    </div>

    </>
  )
}

export default App