// src/components/Header.js
import React from 'react';
import { FaSearch } from "react-icons/fa";

const Header = ({ searchQuery, setSearchQuery }) => {
  return (
    <><header className="app-header">
      <h1>TODO APP</h1>
    </header>
    {/* <div className="search-container"> */}
        {/* <FaSearch className="search-icon" /> */}
        {/* <input */}
          {/* type="text" */}
          {/* placeholder=" Search To-Do" */}
          {/* className="search-input" */}
          {/* value={searchQuery} */}
          {/* onChange={(e) => setSearchQuery(e.target.value)} /> */}
       {/* </div> */}
      </> 
  );
};

export default Header;
