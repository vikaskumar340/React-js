import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { IMG_CDN, MENU_API_URL } from "../utils/constants";
import menuData from "../utils/menu.json";
import menuData2 from "../utils/resMenu2.json";
import Simmer from "./Simmer";
const RestaurantsMenu = () => {

    const { resId } = useParams();
    const [resMenu, setResMenu] = useState(null);
    const [restaurantMenu, setRestaurantMenu] = useState(menuData2);
    console.log(menuData2);

    const fetchMenuData = async () => {
        try {

            /*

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

            // const menuJSON = await menuData.json();
            // console.log(menuJSON.data);
        } catch (e) {
            console.log(e);
        }
    }

    const setupMenuData = () => {
        const menu = menuData2.data.cards[2].groupedCard.cardGroupMap.REGULAR.cards[1].card.card.itemCards;
        console.log(menu);
        setResMenu(menu);
    }



    useEffect(() => {
        setupMenuData();
    }, []);

    let { info: restBasicInfo } = restaurantMenu.data.cards[0].card.card;
    return resMenu === null ? (<Simmer />) : (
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