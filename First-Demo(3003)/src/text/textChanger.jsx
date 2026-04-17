import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { changeText, resetText } from "./textSlice";

const textChanger = () => {
  const [input, setInput] = useState("");
  const text = useSelector((state) => state.text.value);
  const dispatch = useDispatch();

  const handleChange = () => {
    dispatch(changeText(input));
    setInput("");
  };

  const handleReset = () => {
    dispatch(resetText());
    setInput("");
  };

  return (
    <div>
      <h2>{text}</h2>
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>
      <div style={{ marginTop: "10px" }}>
        <button onClick={handleChange}>Change Text</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};

export default textChanger;