import React from "react";

const Child1 = ({updateSelection}) => {
    return(
        <div className="child1">
            <h1>Child Component 1</h1>
            <button onClick={()=>updateSelection("Option 1")}>Option 1</button>
        </div>
    )
}

export default Child1;