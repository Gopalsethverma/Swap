import React, { useContext, useState } from "react";
import { useHistory } from "react-router";
import { AllPostContext } from "../../contextStore/AllPostContext";
import { PostContext } from "../../contextStore/PostContext";
import "./Header.css";
import SwapLogo from "../../assets/SwapLogo";
import SearchIcon from "../../assets/SearchIcon";
import Arrow from "../../assets/Arrow";
import SellButton from "../../assets/SellButton";
import { Link } from "react-router-dom";
import { AuthContext } from "../../contextStore/AuthContext";
import { Firebase } from "../../firebase/config";
import Search from "../Search/Search";


function Header() {
  const { allPost } = useContext(AllPostContext);
  const { setPostContent } = useContext(PostContext);
  const history = useHistory();
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const { user } = useContext(AuthContext);

  // Filter posts by search term
  const handleFilter = (event) => {
    const term = event.target.value;
    setSearchTerm(term);
    if (term === "") {
      setFilteredData([]);
      return;
    }
    const results = allPost.filter(post =>
      post.name.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredData(results);
  };

  // Clear search input and results
  const clearInput = () => {
    setFilteredData([]);
    setSearchTerm("");
  };

  // Handle selecting a search result
  const handleSelectPost = (post) => {
    setPostContent(post);
    history.push("/view");
  };

  // Alert if no items found
  const handleEmptyClick = () => {
    alert("No items found. Please search by product name.");
  };

  // Logout user
  const logoutHandler = () => {
    Firebase.auth()
      .signOut()
      .then(() => {
        history.push("/login");
      });
  };

  return (
    <div className="headerParentDiv">
      <div className="headerChildDiv">
        <div className="brandName">
          <SwapLogo />
        </div>
        <div className="placeSearch">
          <input
            type="text"
            placeholder="Search specific product..."
            value={searchTerm}
            onChange={handleFilter}
          />
          {filteredData.length === 0 ? (
            <div onClick={handleEmptyClick}>
              <SearchIcon />
            </div>
          ) : (
            <div id="clearBtn" onClick={clearInput}>
              <Arrow />
            </div>
          )}
          {filteredData.length > 0 && (
            <div className="dataResult-header">
              {filteredData.slice(0, 15).map((post, idx) => (
                <div
                  key={idx}
                  className="dataItem-header"
                  onClick={() => handleSelectPost(post)}
                >
                  <p>{post.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="productSearch">
          <Search />
        </div>
        <div className="loginPage">
          {user ? (
            user.displayName
          ) : (
            <Link to="/login">
              <span>Login</span>
            </Link>
          )}
          <hr />
        </div>
        {user && (
          <span onClick={logoutHandler} className="logout-span">
            Logout
          </span>
        )}
        <Link to="/create">
          <div className="sellMenu">
            <SellButton />
            <div className="sellMenuContent">
              <span></span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Header;
