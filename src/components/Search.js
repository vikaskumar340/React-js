import { useState } from "react";

const Search = ({ filterTopRatedRest, resetFilter, searchByText}) => {


  const [searchText, setSearchText] = useState("");

  const resetAllFilter = () => {
    setSearchText("");
    resetFilter();
  }

  return (
    <div className="search flex  items-center gap-3 p-2">
      <input className="border border-black border-solid px-1  search-input" placeholder="Search restaurent" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
      <button className="px-2 py-1 rounded-full bg-green-200 search-btn" onClick={() => searchByText(searchText)} >Search</button>
      <button className="px-2 py-1 rounded-full bg-green-200 search-btn search-btn" onClick={filterTopRatedRest}> Top rated restaurents</button>
      <button className="px-2 py-1 rounded-full bg-green-200 search-btnsearch-btn" onClick={resetAllFilter}>Reset Filter</button>
    </div>
  )
}

export default Search;