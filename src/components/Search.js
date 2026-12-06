const Search = ({filterTopRatedRest, resetFilter}) => {
  return (
    <div className="search">
      <button className="search-btn" onClick={filterTopRatedRest}> Top rated restaurents</button>
      <button className="search-btn" onClick={resetFilter}>Reset Filter</button>
    </div>
  )
}

export default Search;