import Body from "./Body";
import Header from "./Header";
import { Outlet } from "react-router-dom";
const AppLayout = () => {
  return (
    <div className="container">
      <Header />
      <div className="wrapper">
        <Outlet />
      </div>
    </div>
  )
}

export default AppLayout;