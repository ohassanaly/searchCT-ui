import React, {useState} from "react";
import {FaSearch} from "react-icons/fa";
import './SearchBar.css';

export const SearchBar = ({setResults}) => {
    const [input, setInput] = useState("");

  const handleSearch = async () => {
    if (!input.trim()) return; // do nothing if empty

    try {
      const response = await fetch("http://127.0.0.1:8000/search/", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_input: input }),
      });
    
    // try {
    //   const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    //     method: "GET"
    //   });
    

      if (!response.ok) {
        console.error("Server error:", response.statusText);
        return;
      }

      const data = await response.json();
      setResults(data); // update parent with results
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
        handleSearch();
        }
    };

    return (
        <div className="input-wrapper">
            <FaSearch id="search-icon"/>
            <input placeholder="Type to search..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}/>
        </div>

    )
}