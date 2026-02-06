import { act } from "react";

const Items = ({ foodItem, activeItem, handleBuyButton }) => {
  return (
    <div className="food-lists">
      <li className={` kg-li list-group-item ${activeItem && "active"}`}>
        <span>{foodItem}</span>
        <button className="kg-button btn btn-info" onClick={handleBuyButton}>
          Buy
        </button>
      </li>
    </div>
  );
};
export default Items;
