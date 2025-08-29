import {useState } from "react";

function Hello(){
    return <h1>Hello React</h1>
}


function Welcome(props){
    return <h2>Hello, {props.name}! </h2>
}


function ChangingColor(){
    const [color, setcolor] = useState("Blue");
    
    return(
        <>
        <h1 style={{color: "black"}}> My color is {color} </h1>
        
        <button type="Button" onClick={() => setcolor("black") }>black</button>

        <button type="Button" onClick={() => setcolor("red")}>red</button>

        <button onClick={()=> setcolor("pink")}>pink</button>
        </>
);
}

function Counter(){
    const [count, setcount] = useState(0);
        return(
            <>
            <h1>Counter: {count} </h1>
            <button onClick={()=> setcount(count + 1)}> Add </button>
            {/* <button onClick={()=> setcount(count - 1)}> Sub </button> */}
            <button onClick={()=> setcount(count > 0 ? count -1 : 0)}> Sub </button>
            <button onClick={()=> setcount(0)}> Reset </button>

            {count === 0 && <p>count is already zero</p>}
            </>
        );
    }


function MyCar(){
    const [brand ] = useState("Car");
    const [model] = useState("Hellcat");
    const [year ] = useState("2020");
    const [color] = useState("Black White Mix");
    return(
        <>
        <h1> My {brand} </h1>
        <p> It is {color} {model} from {year} </p>
        </>
    );
}

export {Hello, Welcome, ChangingColor, Counter, MyCar} ;