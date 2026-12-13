import React, {useState} from "react";
import CategoryItems from "./CategoryItems";

const MenuCategory = ({data}) => {
    const [showItems, setShowItems] = useState(true);
    const handleCollapse = () => {
        setShowItems(!showItems);
    }
    return (
        <div className="border mt-2 mb-2 border-b-1 w-6/12 m-auto shadow-lg" key={data?.title} onClick={handleCollapse}>
            <div className="flex justify-between p-1  cursor-pointer bg-blue-200 ">
                <h3 className="font-bold">{data?.title}</h3>
                <div>🔻</div>
            </div>
            {showItems && <CategoryItems key={data?.categoryId} items={data?.itemCards} />}
        </div>
    )
}



export default MenuCategory;
