import { useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {

const [isLogin, setIsLogin] = useState("Login");
console.log("header rendered");
const isOnline = useOnlineStatus();

  return (
    <div className="flex h-20 justify-between shadow-lg gap-8 px-4 sm:px-6 bg-blue-600 ">
      <div className="flex h-full ">
        <img className="h-20 w-30 object-contain rounded"  src={new URL('../../assets/imgs/food-logo.jpg', import.meta.url).href} />
      </div>
      <div className="nav-items items-center  flex p-2 text-white font-bold ">
        <ul className="flex justify-center px-4 gap-3">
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

 