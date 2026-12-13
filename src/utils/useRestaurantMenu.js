
import { useEffect, useState } from "react";
import { MENU_API_URL } from "./constants";
import resMenuData from "./resMenu2.json";
import resMenuLts from "./resMenuLts.json";
const useRestaurantMenu = (resId) => {
    console.log(`Fetch data for ${resId} menu`);
    const [resInfo, setResInfo] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setResInfo(resMenuLts);
        // console.log({resMenuLts});
    }

 
    return resInfo;
}

export default useRestaurantMenu;

/* 

let menuURL = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.62448069999999&restaurantId=1122716`;

        menuURL = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.4899131&lng=77.33028879999999&restaurantId=1211479&catalog_qa=undefined&submitAction=ENTER`;


        const menuData = await fetch(menuURL);
        
            console.log("Status:", menuData.status);
            console.log("Response OK:", menuData.ok);
            const responseText = await menuData.text();
            console.log("API Response:", responseText);
            let DATA_API_URL = "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.4899131&lng=77.33028879999999&restaurantId=1123777&catalog_qa=undefined&query=Burger&submitAction=ENTER&source=collection";

            const resData = fetch(`${DATA_API_URL}`).
                then((data) => data.json()).then((res) => res);
            resData.then((res) => {
                console.log(res);
            });

            const menuData = await fetch(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.62448069999999&restaurantId=1122716`);
            console.log("Status:", menuData.status);
            console.log("Response OK:", menuData.ok);

            const responseText = await menuData.text();

            console.log("API Response:", responseText);
        */