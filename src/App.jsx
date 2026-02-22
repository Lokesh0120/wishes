import { useState } from "react";
import Sharmi from "./sharmila.jsx";
import Book from "./Book.jsx"; 
import "./App.css";

export default function App() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [showSharmi, setShowSharmi] = useState(false);
  const [showSr, setShowSr] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedDate = date.trim();

    const birthday = "2003-04-16";
    const correctDay = "2026-04-16";
    const currentDate = new Date().toISOString().split("T")[0];

    if (trimmedName === "") {
      alert("Enter the Name");
    } 
    else if (trimmedDate === "") {
      alert("Enter the date");
    } 
    else if (
      trimmedName.toLowerCase() === "sharmila" &&
      trimmedDate === birthday &&
      currentDate === correctDay
    ) {
      setShowSharmi(true);
      setShowSr(false);   // prevent both showing
    } 
    else if (trimmedDate === birthday) {
      setShowSr(true);    // ✅ fixed
      setShowSharmi(false);
    } 
    else {
      alert("Name or Birthday Date is incorrect");
    }
  };

  return (
    <div className="page">
      {!showSharmi && !showSr && (
        <form className="form" onSubmit={handleSubmit}>
          <input
            className="input"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button className="button" type="submit">
            Submit
          </button>
        </form>
      )}

      {showSharmi && <Sharmi />}
      {showSr && <Book />}
    </div>
  );
}