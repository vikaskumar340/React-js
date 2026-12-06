// Manipulate the HTML DOM using Javscript
// const heading = document.createElement("h1");
// heading.innerHTML = "Namaste Everyone";
// const root = document.getElementById("root");
// root.appendChild(heading);

// Manipulate the HTML DOM using React

// Create nested React Elements
// import React from "react";
import ReactDOM from "react-dom/client";
import AppLayout from "./src/components/AppLayout";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />); 