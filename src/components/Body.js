import Search from "./Search";
import RestaurentCard from "./RestaurentCard";
import RestaurentList from "../utils/data.json";
import { useState } from "react";
const Body = () => {

    const [filteredRes, setfilteredRes] = useState(RestaurentList);
    const filterTopRatedRest = () => {
        const filteredData      = filteredRes.filter(({info}) => info.avgRatingString > 4);

        setfilteredRes(filteredData);
    }

    const resetFilter = () => setfilteredRes(RestaurentList);

  return (<div className="app-body">
    <Search filterTopRatedRest={filterTopRatedRest} resetFilter={resetFilter}/>
    <div className="card-listing">
      {filteredRes.map((resData) =>  { return <RestaurentCard key={resData?.info?.id}   resData={resData?.info} /> })}
    </div>
  </div>)
}

export default Body;