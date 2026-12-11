import { useEffect, useState } from "react";
import { DATA_API_URL } from "./constants";
const useRestaurant = () => {

    const [restaurants, setRestaurants] = useState([]);
    const fetchData = async () => {
        const data      = await fetch(DATA_API_URL);
        const resData   = await data.json();
        let restaurants = resData?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
        setRestaurants(restaurants);
    }
    useEffect(() => {
        fetchData();
    }, []);

    return restaurants;
}

export default useRestaurant;