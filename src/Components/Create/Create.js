import React, { Fragment, useState, useContext } from "react";
import "./Create.css";
import Header from "../Header/Header";
import { Firebase } from "../../firebase/config";
import { AuthContext } from "../../contextStore/AuthContext";
import { useHistory } from "react-router";
import GoLoading from "../Loading/GoLoading";

const Create = () => {
  const { user } = useContext(AuthContext);
  const history = useHistory();
  let [name, setName] = useState("");
  let [category, setCategory] = useState("");
  let [price, setPrice] = useState("");
  let [description, setDescription] = useState("");
  let [image, setImage] = useState();
  let [loading,setLoading]=useState(false);
  const handleSubmit = () => {
    setLoading(true);
    let date = new Date().toDateString();
    Firebase.storage()
      .ref(`/image/${image.name}`)
      .put(image)
      .then(({ ref }) => {
        ref.getDownloadURL().then((url) => {
          Firebase.firestore()
            .collection("products")
            .add({
              name,
              category,
              price,
              description,
              url,
              userId: user.uid,
              createdAt: date,
            })
            .then(() => {
              history.push("/");
            });
        });
      });
  };
  return (
    <Fragment>
      <Header />
      {loading && <GoLoading />}
      <div className="create-page-container">
        <div className="create-form-wrapper">
          <div className="create-form-header">
            <h2 className="create-title">Add New Product</h2>
            <p className="create-subtitle">Share your item with the community</p>
          </div>
          
          <form className="create-form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
            <div className="form-group">
              <label className="form-label">Product Name</label>
              <input
                className="form-input"
                type="text"
                name="Name"
                value={name}
                placeholder="Enter product name"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                name="Category"
                onChange={(e) => setCategory(e.target.value)}
                className="form-select"
                required
              >
                <option value="">Select Category</option>
                <option value="Cars">Cars</option>
                <option value="Cameras & Lenses">Cameras & Lenses</option>
                <option value="Computers & Laptops">Computers & Laptops</option>
                <option value="Mobile Phones">Mobile Phones</option>
                <option value="Motorcycles">Motorcycles</option>
                <option value="Tablets">Tablets</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Price (₹)</label>
              <input
                className="form-input"
                type="number"
                name="Price"
                value={price}
                placeholder="Enter price"
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                name="Description"
                value={description}
                placeholder="Describe your product..."
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Product Image</label>
              <div className="image-upload-section">
                {image && (
                  <div className="image-preview">
                    <img
                      alt="Product preview"
                      src={URL.createObjectURL(image)}
                    />
                  </div>
                )}
                <div className="file-input-wrapper">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    className="file-input"
                    required
                  />
                  <label className="file-input-label">
                    {image ? 'Change Image' : 'Choose Image'}
                  </label>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Uploading...' : 'Upload & Submit'}
            </button>
          </form>
        </div>
      </div>
    </Fragment>
  );
};

export default Create;
