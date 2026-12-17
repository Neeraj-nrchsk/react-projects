import { useState } from "react";

// two way binding 

const App = () => {
  const [first, setfirst] = useState("");

  const empty = (e) => {
    setfirst(e.target.value);
  };

  const formHandler = (e) => {
    e.preventDefault();
    console.log("form submited by ", first);
    setfirst(""); // <-- Clears the input box on submit
  };

  return (
    <div>
      <form onSubmit={formHandler}>
        <input
          value={first}
          onChange={empty}
          type="text"
          placeholder="Enter you name"
          onChangev= { (e) => {
            setTitle(e.target.value)
          }
          }
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
