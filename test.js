// async function a() {
//     setTimeout(() => {
//         console.log("a");
//     }, 3000);

// }

// async function b() {
//     console.log("c");
//     await a();
//     console.log("d");
// }

// b();

// // Define a function that returns a Promise which resolves after a delay
// const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// // An async function to demonstrate awaiting the delay
// async function demonstrateDelay() {
//   console.log("Start of function");
//   await delay(2000); // Pause execution for 2 seconds
//   console.log("After 2 seconds");
//   await delay(1000); // Pause execution for 1 second
//   console.log("After another 1 second");
// }

// demonstrateDelay();

// console.log("anushka");
// setTimeout(() =>{
//     console.log("navodita")
// });
// console.log("prachi");

import { useState, useEffect } from "react";

export default function Counter() {
  const [number, setNumber] = useState(0);
  const [num, setNum] = useState(0);
  useEffect(() => {
    console.log("rerendered");
  });

  return (
    <>
      <h1>{number}</h1>
      {console.log("before: ", number)}
      {console.log("before: ", num)}

      <button
        onClick={() => {
          setNumber((number) => {
            return number + 5;
          });
          // setNumber((number)=>{return(number + 5)});
          setNum(num + 8);
          setTimeout(() => {
            alert(number);
            // setNum(num+10);
          }, 3000);
          {
            console.log("in: ", number);
          }
          {
            console.log("in: ", num);
          }
        }}
      >
        +5
      </button>

      {console.log("after: ", number)}
      {console.log("after: ", num)}
    </>
  );
}
