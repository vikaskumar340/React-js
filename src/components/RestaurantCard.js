import { Link } from "react-router-dom";
import { IMG_CDN } from "../utils/constants";

const RestaurantCard = ({ resData }) => {
  const { id, name, cuisines, avgRatingString, costForTwo, cloudinaryImageId, areaName, locality, sla } = resData;
  const { slaString } = sla;
  return (
    <div className="p-2 m-2 w-[280px] bg-gray-100 rounded-md hover:bg-gray-300">
      <div >
        {/* <img className="card-image" src={new URL('./assets/imgs/food-logo.jpg', import.meta.url).href} /> */}
        <img className="card-image rounded-md h-[150px]" src={`${IMG_CDN}${cloudinaryImageId}`} />
      </div>
      <div className="card-content">
        <div id="card-title" className="font-bold py-1">{name}</div>
        {cuisines && <div id="cuisine">{cuisines.join(", ")}</div>}
        <div id="card-eta">{slaString}</div>
        {costForTwo && <div id="card-costing">{costForTwo}</div>}
        {avgRatingString && <div id="card-rating">{avgRatingString} star</div>}
        {areaName && <div id="card-rating">{locality} ({areaName ? areaName : '-'})</div>}
        <Link to={`restaurants/${id}`}> <button className="px-1 py-1 mt-2 bg-blue-700 text-white font-bold cursor-pointer rounded-md">Show Menu</button></Link>

      </div>
    </div>
  )
}

export const withPropmotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div >
        <label className="absolute bg-blue-500 rounded-md px-2 m-2 ml-2 text-white font-bold">Promoted</label>
        <RestaurantCard {...props} />
      </div>
    )
  }
}

export default RestaurantCard;