

import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";


import AppLayout from "./src/components/AppLayout";
import Contact from "./src/components/pages/Contact";
import About from "./src/components/pages/About";
import Error from "./src/components/pages/Error";
import Body from "./src/components/Body";
import RestaurantsMenu from "./src/components/RestaurantsMenu";


const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                path: "/",
                element: <Body />
            },
            {
                path: "/about",
                element: <About />,
            },
            {
                path: "/contact",
                element: <Contact />
            },
            {
                path:"/restaurants/:resId",
                element:<RestaurantsMenu />
            }

        ],
        errorElement: <Error />
    }

]);


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);
// root.render(<AppLayout />); 