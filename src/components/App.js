
import React, { useState } from "react";
import './../styles/App.css';
import Child1 from "./Child1";
import Child2 from "./Child2";

const App = () => {
  const [selectedOption,setSelectedOption] = useState("");
  const updateSelection = (selection) => {
    setSelectedOption(selection);
  }
  return (
    <div className="parent">
        <h1>Parent Component</h1>
        <Child1 updateSelection={updateSelection}/>
        <Child2 updateSelection={updateSelection}/>
        <p>Selected Option: {selectedOption}</p>
    </div>
  )
}

export default App
