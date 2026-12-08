import { Link } from "react-router-dom";
import {IMG_CDN} from "../utils/constants";

const RestaurantCard = ({resData}) => {
  const {id,name, cuisines, avgRatingString, costForTwo, cloudinaryImageId , areaName, locality, sla} = resData;
  const {slaString} = sla;
  return (
    <div className="card">
      <div >
        {/* <img className="card-image" src={new URL('./assets/imgs/food-logo.jpg', import.meta.url).href} /> */}
        <img className="card-image" src={`${IMG_CDN}${cloudinaryImageId}`} />
      </div>
      <div className="card-content">
        <div id="card-title">{name}</div>
        {cuisines && <div id="cuisine">{cuisines.join(", ")}</div>}
        <div id="card-eta">{slaString}</div>
        {costForTwo && <div id="card-costing">{costForTwo}</div>}
        {avgRatingString && <div id="card-rating">{avgRatingString} star</div>}
        {areaName && <div id="card-rating">{locality} ({areaName ? areaName  : '-'})</div>}
        <Link to={`restaurants/${id}`}> <button> show menu items...</button></Link>

      </div>
    </div>
  )
}

export default RestaurantCard;