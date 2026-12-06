// Manipulate the HTML DOM using Javscript
// const heading = document.createElement("h1");
// heading.innerHTML = "Namaste Everyone";
// const root = document.getElementById("root");
// root.appendChild(heading);

// Manipulate the HTML DOM using React

// Create nested React Elements
import React from "react";
import ReactDOM from "react-dom/client";
import RestaurentList from "./utils/data.json";
import { IMG_CDN } from "./utils/constants";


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

const RestaurentCard = ({resData}) => {
  const {name, cuisines, avgRatingString, costForTwo, cloudinaryImageId , areaName, locality, sla} = resData;
  const {slaString} = sla;
  return (
    <div className="card">
      <div >
        {/* <img className="card-image" src={new URL('./assets/imgs/food-logo.jpg', import.meta.url).href} /> */}
        <img className="card-image" src={`${IMG_CDN}${cloudinaryImageId}`} />
      </div>
      <div className="card-content">
        <div id="card-title">{name}</div>
        {cuisines && <div id="cuisine">{cuisines.join(", ")}</div>}
        <div id="card-eta">{slaString}</div>
        {costForTwo && <div id="card-costing">{costForTwo}</div>}
        {avgRatingString && <div id="card-rating">{avgRatingString} star</div>}
        {areaName && <div id="card-rating">{locality} ({areaName ? areaName  : '-'})</div>}

      </div>
    </div>
  )
}

const Body = () => {
  return (<div className="app-body">
    <Search />
    <div className="card-listing">


      {RestaurentList.map((resData) =>  { return <RestaurentCard key={resData?.info?.id}   resData={resData?.info} /> })}
       
      
    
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