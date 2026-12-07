import { useState } from "react";

const Header = () => {

  const [isLogin, setIsLogin] = useState("Login");
console.log("header rendered")
  return (
    <div className="header">
      <div className="logo-section">
        <img className="logo" src={new URL('../../assets/imgs/food-logo.jpg', import.meta.url).href} />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>Cart</li>
          <li><button 
          onClick={() => {
            setIsLogin((prev) => prev === "Login" ? "Logout" : "Login")
          }}
          >{isLogin}</button></li>
        </ul>
      </div>
    </div>
  )
}

export default Header;

 