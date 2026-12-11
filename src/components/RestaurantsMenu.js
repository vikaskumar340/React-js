import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { IMG_CDN, MENU_API_URL } from "../utils/constants";
 import useRestaurantMenu from "../utils/useRestaurantMenu.js";
import menuData2 from "../utils/resMenu2.json";
import Simmer from "./Simmer";

const RestaurantsMenu = () => {

    const { resId } = useParams();
 
    const resMenuData = useRestaurantMenu(resId);

    if(resMenuData === null) {
        return <Simmer />;
    }
 
    let { info: restBasicInfo } = resMenuData.data.cards[0].card.card;
    const resMenu = resMenuData.data.cards[2].groupedCard.cardGroupMap.REGULAR.cards[1].card.card.itemCards;
    return   (
        <div className="restaurant-menu">
            <div className="resInfo">
                <div className="resTitle">
                    <h2>{restBasicInfo?.name} {resId}</h2>
                    <p>{restBasicInfo.costForTwoMessage}</p>
                    <p>{restBasicInfo.cuisines.join(", ")}</p>
                    <p>{restBasicInfo.avgRating}</p>
                </div>
                <div className="resImg">
                    <img className="res-menu-img" src={`${IMG_CDN}${restBasicInfo.cloudinaryImageId}`} />
                </div>
            </div>


            <div className="resMenu">
                {resMenu.map(({ card }) => {
                    const {info} = card;
                    return (
                        <div className="menu-item" key={info.id}>
                            <div className="menu-info">
                                <h3>{info.name}</h3>
                                <p>₹{info?.defaultPrice/ 100 || info?.price / 100}</p>
                                {info?.ratings?.aggregatedRating?.rating && <p>{info?.ratings?.aggregatedRating?.rating} star</p>}
                            </div>
                            <div>
                                <img className="menu-item-img" src={`${IMG_CDN}${info.imageId}`} />
                            </div>
                        </div>
                    )
                })}

            </div>

        </div>
    )
}

export default RestaurantsMenu;