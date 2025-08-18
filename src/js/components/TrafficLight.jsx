import React, { useState } from "react";
import "../../styles/index.css";

const TrafficLight = () => {
  const [activeColor, setActiveColor] = useState("red");
  const [colors, setColors] = useState(["red", "green", "yellow"]);

  
  const toggleColor = () => {
    const currentIndex = colors.indexOf(activeColor);
    const nextIndex = (currentIndex + 1) % colors.length;
    setActiveColor(colors[nextIndex]);
  };

  
  const addPurple = () => {
    if (!colors.includes("purple")) {
      setColors([...colors, "purple"]);
    }
  };

  return (
    <div className="container">
      <div className="traffic-light">
        {colors.map((color) => (
          <div
            key={color}
            className={`light ${color} ${activeColor === color ? "active" : ""}`}
            onClick={() => setActiveColor(color)}
          ></div>
        ))}
      </div>

      <div className="buttons">
        <button onClick={toggleColor}>Alternar color</button>
        <button onClick={addPurple} disabled={colors.includes("purple")}>
          Añadir púrpura
        </button>
      </div>
    </div>
  );
};

export default TrafficLight;