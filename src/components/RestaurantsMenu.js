import { useParams, useSearchParams } from "react-router-dom";
import { IMG_CDN, MENU_API_URL } from "../utils/constants";
import useRestaurantMenu from "../utils/useRestaurantMenu.js";
import menuData2 from "../utils/resMenu2.json";
import Simmer from "./Simmer";
import MenuCategory from "./MenuCategory.js";


const RestaurantsMenu = () => {

    const { resId } = useParams();
 
    const resMenuData = useRestaurantMenu(resId);
    
    if(resMenuData === null) {
        return <Simmer />;
    }


    const menuCateList =  resMenuData.data.cards[3]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter((cd) => cd?.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory" );
    console.log({menuCateList});
 
    let { info: restBasicInfo } = resMenuData.data.cards[2].card.card;
    const resMenu = [];// resMenuData.data.cards[2].groupedCard.cardGroupMap.REGULAR.cards[1].card.card.itemCards;
    return   (
        <div className="mt-10 restaurant-menu w-100%">
            <div className=" p-2 flex bg-gray-200 justify-around rounded-md w-[80%] m-auto resInfo ">
                <div className="resTitle">
                    <h2 className="font-bold text-2xl">{restBasicInfo?.name} {resId}</h2>
                    <p className="text-xl">{restBasicInfo.costForTwoMessage}</p>
                    <p className="text-xl">{restBasicInfo.cuisines.join(", ")}</p>
                    <p className="text-xl">{restBasicInfo.avgRating}</p>
                </div>
                <div className="resImg">
                    <img className="res-menu-img rounded-md w-[200px] h-[200px] " src={`${IMG_CDN}${restBasicInfo.cloudinaryImageId}`} />
                </div>
            </div>

            { menuCateList.map(({card}) => <MenuCategory data={card?.card} key={card?.card?.categoryId}/> )
            }




            <div className="rounded-md w-[70%] m-auto  resMenu">
                {/* {resMenu.map(({ card }) => {
                    const {info} = card;
                    return (
                        <div className="flex justify-around menu-item my-2 bg-gray-100 rounded-md hover:bg-gray-200"  key={info.id}>
                            <div className="menu-info ">
                                <h3 className="text-md font-bold">{info.name}</h3>
                                <p>₹{info?.defaultPrice/ 100 || info?.price / 100}</p>
                                {info?.ratings?.aggregatedRating?.rating && <p>{info?.ratings?.aggregatedRating?.rating} star</p>}
                            </div>
                            <div className="my-2">
                                <img className="rounded-md h-40 w-[250px] menu-item-img" src={`${IMG_CDN}${info.imageId}`} />
                            </div>
                        </div>
                    )
                })} */}

            </div>

        </div>
    )
}

export default RestaurantsMenu;