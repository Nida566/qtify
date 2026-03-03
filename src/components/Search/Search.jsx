import "./Search.css";
import searchIcon from "../../assets/search.png";

function Search({ placeholder }) {
  return (
    <div className="wrapper">
      <input
        type="text"
        className="search"
        placeholder={placeholder}
      />
      <button className="searchButton">
        <img src={searchIcon} alt="search" />
      </button>
    </div>
  );
}

export default Search;