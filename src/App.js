import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [colorClass, setColorClass] = useState("");
  const [bmiPercent, setBmiPercent] = useState(0);
  const [barColor, setBarColor] = useState("teal"); // NEW

  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Please enter both weight and height!");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setCategory("Underweight");
      setColorClass("underweight");
      setBarColor("blue");
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setCategory("Normal weight");
      setColorClass("normal");
      setBarColor("green");
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setCategory("Overweight");
      setColorClass("overweight");
      setBarColor("orange");
    } else {
      setCategory("Obese");
      setColorClass("obese");
      setBarColor("red");
    }

    // Progress bar calculation (max at 40)
    const percent = Math.min((bmiValue / 40) * 100, 100);
    setBmiPercent(percent);
  };

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <input
        type="number"
        placeholder="Enter weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <input
        type="number"
        placeholder="Enter height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <button onClick={calculateBMI}>Calculate BMI</button>

      {bmi && (
        <>
          <div className="result">
            <p>Your BMI: <b>{bmi}</b></p>
            <p className={`category ${colorClass}`}>{category}</p>
          </div>

          {/* Progress Bar */}
          <div className="progress-container">
            <div
              className="progress-bar"
              style={{
                width: `${bmiPercent}%`,
                background: barColor, // Color changes dynamically
              }}
            ></div>
          </div>
          <div className="progress-labels">
            <span>0</span>
            <span>18.5</span>
            <span>24.9</span>
            <span>29.9</span>
            <span>40+</span>
          </div>

          {/* BMI Category Chart */}
          <div className="bmi-chart">
            <h3>BMI Categories</h3>
            <ul>
              <li className="underweight">Underweight: &lt; 18.5</li>
              <li className="normal">Normal weight: 18.5 – 24.9</li>
              <li className="overweight">Overweight: 25 – 29.9</li>
              <li className="obese">Obese: 30 or higher</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
