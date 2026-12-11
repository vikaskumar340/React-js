import Search from "./Search";
import RestaurantCard from "./RestaurantCard"; 
import { useEffect, useState } from "react";
import { DATA_API_URL } from "../utils/constants";
import Simmer from "./Simmer";
import useRestaurant from "../utils/useRestaurant";
const Body = () => {

  const [filteredRes, setfilteredRes]   = useState([]);
  let {loading,restaurantsData, error } = useRestaurant();

  const resetFilter = () => setfilteredRes(restaurantsData);
  const filterTopRatedRest = () => {
    resetFilter();
    const filteredData = restaurantsData.filter(({ info }) => info.avgRatingString > 4);
    setfilteredRes(filteredData);
  }

  const searchByText = (searchText) => {
    resetFilter(); 
    if (searchText === "" || searchText === null || searchText === undefined) {
      return true;
    };
    const filteredByText = restaurantsData.filter(({ info }) => info.name.toLowerCase().includes(searchText.toLowerCase()));
    setfilteredRes(filteredByText);
  }


  useEffect(() => {
    console.log("use Effect called  in component");
    setfilteredRes(restaurantsData);
  }, [restaurantsData]);

  console.log("body component rendered");


  return (<div className="app-body">
    <Search filterTopRatedRest={filterTopRatedRest} searchByText={searchByText} resetFilter={resetFilter} />
    {loading && <Simmer />}
    {error && <h2>Error in loading page...</h2>}
    <div className="card-listing">
      {filteredRes.map((resData) => { return <RestaurantCard key={resData?.info?.id} resData={resData?.info} /> })}
    </div>
  </div>)
}

export default Body;