import { useState } from "react";

const App = () => {
  const [first, setfirst] = useState("");

  const empty = (e) => {
    setfirst(e.target.value);
  };

  const formHandler = (e) => {
    e.preventDefault();
    console.log("form submited...", first);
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
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
