import { IoMdSearch } from "react-icons/io";
const SearchBootcamp = ({handleSearch}) => {
  return (
    <div className="searchBlock">
        <span>
            <input type="text" placeholder="search bootcamps" onInput={(e)=>handleSearch(e.target.value)}/>
        </span>
        <span className="searchIcon">
           <IoMdSearch />
        </span>
    </div>
  )
}

export default SearchBootcamp