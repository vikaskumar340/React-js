import { useState } from "react";

const Search = ({ filterTopRatedRest, resetFilter, searchByText}) => {


  const [searchText, setSearchText] = useState("");

  const resetAllFilter = () => {
    setSearchText("");
    resetFilter();
  }

  return (
    <div className="search">
      <input className="search-input" placeholder="Search restaurent" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
      <button className="search-btn" onClick={() => searchByText(searchText)} >Search</button>
      <button className="search-btn" onClick={filterTopRatedRest}> Top rated restaurents</button>
      <button className="search-btn" onClick={resetAllFilter}>Reset Filter</button>
    </div>
  )
}

export default Search;