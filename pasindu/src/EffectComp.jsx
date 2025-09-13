import { useEffect, useState } from "react";

function EffectComp(){
    const [value , setValue]= useState(0);
    const [count , setCount]= useState(0);

    useEffect(() => {
        document.title = `${value}`;
    });

    return(
        <><h1>Value: {value}</h1>
        <button onClick={() => setValue(value + 1)}>Increment</button></>
    );
}

export default EffectComp;