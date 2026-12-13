import { useEffect, useState } from "react";
import { DATA_API_URL } from "./constants";
const useRestaurant = () => {

    const [restaurantsData, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const fetchData = async () => {
        try {
            const data = await fetch(DATA_API_URL);

            if(!data.ok) {
                throw new Error("fetch to fetch restaurant data");
            }


            const resData = await data.json();
            let restaurants = resData?.data?.cards?.[2]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
            // console.log(restaurants);
            setRestaurants(restaurants);
            
        } catch (e) {
            setRestaurants([]);
            setError(e.message);
        } finally {
            console.log("fetch data api called");
            setLoading(false);
        }
    }
    useEffect(() => {
        console.log("useEffect called in hook");
        fetchData();
    }, []);

    return {restaurantsData, error, loading};
}

export default useRestaurant;

// // const menuData = await fetch(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.62448069999999&restaurantId=425&submitAction=ENTER`);