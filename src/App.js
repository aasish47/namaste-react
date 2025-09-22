// import React from "react";
// import ReactDOM from 'react-dom/client';

// const root = ReactDOM.createRoot(document.getElementById("root"));
// const heading = React.createElement(
//   "h1",
//   { id: "heading" },
//   "Hello World From React"
// );

// // heading: is not a html element it's a react object

// const parent = React.createElement("div", { id: "parent" }, [
//   React.createElement("div", { id: "child" }, [
//     React.createElement("h1", {}, "I m learning REACT."),
//     React.createElement("h2", {}, "Aasish "),
//   ]),
//   React.createElement("div", { id: "child2" }, [
//     React.createElement("h1", {}, "I am h1 tag"),
//     React.createElement("h2", {}, "I am h2 tag"),
//   ]),
// ]);

// // JSX

// console.log(parent);
// root.render(parent);

// import React from "react";
// import ReactDOM from "react-dom/client";

// const root = ReactDOM.createRoot(document.getElementById("root"));

// const heading = React.createElement("h1", {id: "heading"}, "Namaste React");

// JSX - HTML-like or XML-like syntax and not HTML in JS.
// JSX (transpiled before it reaches the JS) - PARCEL - Babel
// Babel(Nothing but a JS compiler): converts the code into something that the js engines understand
// the JSX code => React.createElement => ReactElement-JS Object => HTMLElement(render)
// for writing in multiple line u have to surround the whole code snippet with ()
// const jsxHeading = <h1>Namaste Aasish</h1>;

// React Component
// Class based component - OLD
// Functional Component - NEW

// React Functional Component is just a normal JS Function that returns some JSX element
// const Title = ()=>(
//   <h1 className="head" tabIndex="5">My title</h1>
// );
// const Test = function (){
//   return (<p>Hello World</p>);
// }
// const Tag = (<p>This is just a tag not a function</p>);
// const HeadingComponent = ()=>(
//   // must have parent container
//   <div id = "container">
//     <Title />
//     <Test />
//     {Tag}
//     <h1 className="heading">React Heading Component</h1>
//   </div>
// );

// React Element and React Component

// console.log(heading);
// console.log(jsxHeading);

// // we can't render react compnent using root.render(); we have to put the name in < />
// root.render(jsxHeading);
// root.render(<HeadingComponent />);

import React, { useContext } from "react";
import ReactDOM from "react-dom/client";

import Header from "./components/Header";
import Body from "./components/Body";
import { Provider } from "react-redux";
import { store } from "./state/store";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import About from "./components/About";
import Error from "./components/Error";
import Quotes from "./components/Quotes";


const root = ReactDOM.createRoot(document.getElementById("root"));


const cardBackgroundColor = {
  // this is not css it's JSX.
  backgroundColor: "#f0f0f0",
};


const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout/>,
    children: [
        {
          path: "/",
          element: <Body />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/quotes",
          element: <Quotes />
        },
    ],
    errorElement: <Error/>
  },

]);

root.render(
  <RouterProvider router={appRouter}/>
  // <Provider store = {store}>
  // </Provider>
);
