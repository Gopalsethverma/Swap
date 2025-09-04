import React, { useContext, useEffect, useState } from "react";
import { PostContext } from "../../contextStore/PostContext";
import { Firebase } from "../../firebase/config";
import { useHistory } from "react-router";
import "./View.css";
function View() {
  let { postContent } = useContext(PostContext);//from the global store PostContext we can get information about desired product post that we want to show (the user is clicked item on the card)

  const [userDetails, setUserDetails] = useState();//we want show the details of who is posted the add and we dont know,so we want retreive user data from firebase who is posted this add
  const history = useHistory();//if user click the refresh of the page then PostContext data will be erased so it will throws an error so that time we want redirect this page to home page
  useEffect(() => {
    let { userId } = postContent;
    if (userId === undefined) {
      history.push("/");
    } else {
      Firebase.firestore()
        .collection("users")
        .where("id", "==", userId)
        .get()
        .then((res) => {
          res.forEach((doc) => {
            setUserDetails(doc.data());
          });
        });
    }
  }, [history, postContent]);
  return (
    <div className="view-page-container">
      <div className="view-content-wrapper">
        <div className="product-image-section">
          <div className="image-container">
            <img src={postContent.url} alt={postContent.name} />
          </div>
        </div>
        
        <div className="product-info-section">
          <div className="product-header">
            <h1 className="product-title">{postContent.name}</h1>
            <div className="product-price">₹ {postContent.price}</div>
            <div className="product-meta">
              <span className="category-badge">{postContent.category}</span>
              <span className="date-posted">Posted on {postContent.createdAt}</span>
            </div>
          </div>
          
          <div className="product-description-section">
            <h3 className="section-title">Product Description</h3>
            <div className="description-content">
              <p>{postContent.description}</p>
            </div>
          </div>
          
          {userDetails && (
            <div className="seller-info-section">
              <h3 className="section-title">Seller Information</h3>
              <div className="seller-details">
                <div className="seller-item">
                  <span className="seller-label">Name:</span>
                  <span className="seller-value">{userDetails.name}</span>
                </div>
                <div className="seller-item">
                  <span className="seller-label">Phone:</span>
                  <span className="seller-value">{userDetails.phone}</span>
                </div>
                <button className="contact-seller-btn">
                  Contact Seller
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default View;
