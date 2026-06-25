import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";

import { setSearch } from "../redux/searchSlice";

function Header() {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.cart);

  const currentSearch = useSelector((state) => state.search.value);

  // const[
  // search,
  // setLocalSearch
  // ]=
  // useState("")

  const [search, setLocalSearch] = useState(currentSearch);

  useEffect(() => {
    setLocalSearch(currentSearch);
  }, [currentSearch]);
  /*
function handleSearch(e){

e.preventDefault()

dispatch(

setSearch(

search

)

)

navigate("/")

}
*/

  function handleSearch(e) {
    e.preventDefault();

    dispatch(setSearch(search.trim()));

    navigate("/");
  }

  //
  return (
    <header className="header">
      <div
        className="logo"
        onClick={() => {
          dispatch(setSearch(""));

          navigate("/");
        }}
      >
        🛍 ShoppyGlobe
      </div>

      <nav className="nav">
        <a
          onClick={() => {
            dispatch(setSearch(""));

            navigate("/");
          }}
        >
          Home
        </a>

        <a>Shop</a>

        <a>New Arrivals</a>

        <a>Men</a>

        <a>Women</a>

        <a>Accessories</a>
      </nav>

      <form onSubmit={handleSearch}>
        <input
          className="search"
          value={search}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder="Search for products..."
        />
      </form>

      <div className="icons">
        🔍 👤
        <div onClick={() => navigate("/cart")}>
          🛒
          <span>{cart.length}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
