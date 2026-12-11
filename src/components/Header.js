import { useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {

const [isLogin, setIsLogin] = useState("Login");
console.log("header rendered");
const isOnline = useOnlineStatus();

  return (
    <div className="header">
      <div className="logo-section">
        <img className="logo" src={new URL('../../assets/imgs/food-logo.jpg', import.meta.url).href} />
      </div>
      <div className="nav-items">
        <ul>
          <li>Online Status: {isOnline ? '🟢' :'🔴'}</li>
          <li> <Link to="/"> Home </Link></li>
          <li> <Link to="/about?name=vikas"> About Us </Link></li>
          <li> <Link to="/contact"> Contact Us </Link></li>
          <li> <Link to="/cart"> Cart </Link></li>
           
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

 