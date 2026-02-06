import "./App.css";
import AppName from "./components/AppName";
import InputArea from "./components/inputArea";
import FoodItems from "./components/FoodItems";
import { useState } from "react";

function App() {
  const [textToShow, setTextToShow] = useState("Food Items entered by user");
  const [foodItems, setFoodItems] = useState(["Pizza", "Burger", "Pasta"]);

  const handleInputChange = (event) => {
    if (event.key === "Enter") {
      setFoodItems(() => [...foodItems, event.target.value]);
    }
    setTextToShow(event.target.value);
    // setFoodItems((prevFoodItems) => [...prevFoodItems, event.target.value]);
  };
  const handleAddFoodItem = () => {};
  return (
    <>
      <center className="app-container">
        <AppName />
        <InputArea handleInputChange={handleInputChange} />
        <FoodItems foodItems={foodItems} />
      </center>
    </>
  );
}

export default App;
