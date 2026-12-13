import Body from "./Body";
import Header from "./Header";
import { Outlet } from "react-router-dom";
const AppLayout = () => {
  return (
    <div className=" inset-x-0 top-0 z-10 border-b border-gray-950/5 dark:border-white/10">
      <Header />
      <div className="top-15">
        <Outlet />
      </div>
    </div>
  )
}

export default AppLayout;