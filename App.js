// Manipulate the HTML DOM using Javscript
// const heading = document.createElement("h1");
// heading.innerHTML = "Namaste Everyone";
// const root = document.getElementById("root");
// root.appendChild(heading);

// Manipulate the HTML DOM using React

// Create nested React Elements
import React from "react";
import ReactDOM from "react-dom/client";

// React element
const heading = React.createElement("h1", { key: 101, id: "heading-success", className: "heading" }, "Get started with react element", " get started with jsx", " one more child sdsd");


// JSX => React.CreateElement => root(render)
const headingWithJSX = <h2 key={102}>This is heading with JSX</h2>

const Title  = () => <h2>This is title component</h2>
const HeadingComponent = () => {
  return (
    <div key="103">
      <div>This is text only</div>
      <Title />
      {Title()}
      <h2 key={103}>
        This is heading component with functional component
      </h2>
    </div> )
}

const container =  (<div>
  <h2>Container with </h2>
  <HeadingComponent />
</div>);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(container);
// root.render([heading,headingWithJSX,<HeadingComponent key={104} />]);