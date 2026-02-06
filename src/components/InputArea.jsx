const InputArea = ({ handleInputChange }) => {
  return (
    <div className="input-area">
      <input
        type="text"
        placeholder="Enter food item"
        id="food-input"
        onKeyDown={handleInputChange}
      />
    </div>
  );
};
export default InputArea;
