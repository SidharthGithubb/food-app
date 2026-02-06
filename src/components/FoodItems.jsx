import Items from "./Items";
import { useState } from "react";

const FoodItems = ({ foodItems }) => {
  const [activeItem, setActiveItem] = useState([]);

  let onBuyButton = (item, event) => {
    setActiveItem([...activeItem, item]);
  };
  return (
    <>
      <ul className="list-group kg-ul">
        {foodItems.map((item) => {
          return (
            <Items
              key={item}
              foodItem={item}
              active={activeItem.includes(item)}
              handleBuyButton={(event) => onBuyButton(item, event)}
            />
          );
        })}
      </ul>
    </>
  );
};
export default FoodItems;
