import { useState } from "react"

const App = () => {

  const [num, setUser] = useState({user : "apnacollege" , age : 12})

  const [array, setArray] = useState([11,22,33,44]);
// method one 
  const btnClk = () => {
    let newNaam = {...num}
    newNaam.user = 'Coding School';

    setUser(newNaam);
  }
   
  // const btnClk = () => {
  //   setUser(prev => ({...prev, user:'abc'}));
  // }


  // const arr = () => {
  //     let newArr = [...array];
  //     newArr.push(100);

  //     setArray(newArr);
  // }

  // method two 

  const arr = () => {

      // batch update concept here when we multiple change at the same time 
    setArray(prev => [...prev,1]);
    setArray(prev => [...prev,1]); 
    setArray(prev => [...prev,1])
  }

  return (
    <div>
      <h1>{num.user} : {num.age}</h1>
      <h1>{array}</h1>
      <button onClick={btnClk}>click1</button>
      <button onClick={arr}>Click2</button>
    </div>
  )
}

export default App