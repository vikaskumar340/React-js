import Search from "./Search";
import RestaurantCard from "./RestaurantCard"; 
import { useEffect, useState } from "react";
import { DATA_API_URL } from "../utils/constants";
import Simmer from "./Simmer";
const Body = () => {

  const [filteredRes, setfilteredRes] = useState([]);
  const [restaurantsData, setRestaurantsData] = useState([]);
  const [loading, setLoading] = useState(false);

  const resetFilter = () => setfilteredRes(restaurantsData);

  const filterTopRatedRest = () => {
    resetFilter();
    const filteredData = restaurantsData.filter(({ info }) => info.avgRatingString > 4);
    setfilteredRes(filteredData);
  }

  // searchByText
  const searchByText = (searchText) => {
    resetFilter();
    console.log(searchText);
    if (searchText === "" || searchText === null || searchText === undefined) {
      return true;
    };
    const filteredByText = restaurantsData.filter(({ info }) => info.name.toLowerCase().includes(searchText.toLowerCase()));
    setfilteredRes(filteredByText);
  }

  const fetchData = async () => {

    setLoading(true);
    const resData = fetch(`${DATA_API_URL}`).
      then((data) => data.json()).then((res) => res);
    resData.then((res) => {
      console.log(res?.data?.cards);
      let restaurants = res?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
      setRestaurantsData(restaurants);
      setfilteredRes(restaurants);
      console.log(restaurants.length);
      if (restaurants.length > 0) {

        setLoading(false);
      }
    });

    



    // const menuData = await fetch(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.62448069999999&restaurantId=425&submitAction=ENTER`);
 


  }


  useEffect(() => {
    console.log("useEffect called");
    fetchData();
  }, []);

  console.log("body component rendered");


  return (<div className="app-body">

    <Search filterTopRatedRest={filterTopRatedRest} searchByText={searchByText} resetFilter={resetFilter} />


    {loading && <Simmer />}
    <div className="card-listing">
      {filteredRes.map((resData) => { return <RestaurantCard key={resData?.info?.id} resData={resData?.info} /> })}
    </div>
  </div>)
}

export default Body;