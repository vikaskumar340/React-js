import Search from "./Search";
import RestaurantCard,{withPropmotedLabel} from "./RestaurantCard";
import { useEffect, useState } from "react";
import { DATA_API_URL } from "../utils/constants";
import Simmer from "./Simmer";
import useRestaurant from "../utils/useRestaurant";
const Body = () => {

  const [filteredRes, setfilteredRes] = useState([]);
  let { loading, restaurantsData, error } = useRestaurant();
  console.log("restaurantsData", restaurantsData);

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

  const PrmotedRestaurantCard = withPropmotedLabel(RestaurantCard);
  console.log("body component rendered");


  return (<div className="app-body">
    <Search filterTopRatedRest={filterTopRatedRest} searchByText={searchByText} resetFilter={resetFilter} />
    {loading && <Simmer />}

    

    {error && <h2>Error in loading page...</h2>}
    <div className="flex flex-wrap mx-10">
      {filteredRes.map((resData) => 
        resData?.info?.isOpen 
        ? <PrmotedRestaurantCard key={resData?.info?.id} resData={resData?.info} /> 
        : <RestaurantCard key={resData?.info?.id} resData={resData?.info} 
          /> 
        )}
    </div>
  </div>)
}

export default Body;