// Manipulate the HTML DOM using Javscript
// const heading = document.createElement("h1");
// heading.innerHTML = "Namaste Everyone";
// const root = document.getElementById("root");
// root.appendChild(heading);

// Manipulate the HTML DOM using React

// Create nested React Elements
import React from "react";
import ReactDOM from "react-dom/client";


// Header 
const Header = () => {
  return (
    <div className="header">
      <div className="logo-section">
        <img className="logo" src={new URL('./assets/imgs/food-logo.jpg', import.meta.url).href} />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  )
}

const Search = () => {
  return (
    <div className="search">
      <span>Search</span>
    </div>
  )
}

const RestaurentCard = () => {
  return (
    <div className="card">
      <div >
        <img className="card-image" src={new URL('./assets/imgs/food-logo.jpg', import.meta.url).href} />
      </div>
      <div className="card-content">
        <div id="card-title">Makana food</div>
        <div id="cuisine">Roti,Biryani, Indian food</div>
        <div id="card-eta">35 minutes</div>
        <div id="card-rating">4.2 start</div>
      </div>
    </div>
  )
}

const Body = () => {
  return (<div className="app-body">
    <Search />
    <div className="card-listing">


      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
      <RestaurentCard />
    </div>
  </div>)
}

const AppLayout = () => {
  return (
    <div className="container">
      <Header />
      <Body />
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />); 