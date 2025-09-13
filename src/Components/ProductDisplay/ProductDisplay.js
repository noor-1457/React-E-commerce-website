import React, { useContext } from "react";
import "./ProductDisplay.css";
import star_icon from "../Assets/star.png";
import dull_icon from "../Assets/star (1).png";
import { ShopContext } from "../../Context/ShopContext";
// import { Product } from "../../Pages/Product";

export const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);
  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-image-list">
          <img src={product.image} alt="" width="200px" height="170px" />
          <img src={product.image} alt="" width="200px" height="170px" />
          <img src={product.image} alt="" width="200px" height="170px" />
          <img src={product.image} alt="" width="200px" height="170px" />
        </div>
        <div className="productdisplay-image">
          <img
            className="productdisplay-main-image"
            src={product.image}
            alt=""
            width="550px"
            height="700px"
          />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-star">
          <img src={star_icon} alt="" width="20px" height="20px" />
          <img src={star_icon} alt="" width="20px" height="20px" />
          <img src={star_icon} alt="" width="20px" height="20px" />
          <img src={star_icon} alt="" width="20px" height="20px" />
          <img src={dull_icon} alt="" width="20px" height="20px" />
          <p>(122)</p>
        </div>
        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-prices-old">
            ${product.old_price}
          </div>
          <div className="productdisplay-right-prices-new">
            ${product.new_price}
          </div>
        </div>
        <div className="productdisplay-right-description">
          Crafted with premium-quality fabric, this piece combines comfort,
          durability, and timeless style.
        </div>
        <div className="productdisplay-right-size">
          <h1>Select Size</h1>
          <div className="productdisplay-right-sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>
        <button
          onClick={() => {
            addToCart(product.id);
          }}
        >
          ADD TO CART
        </button>
        <p className="productdisplay-right-category">
          <span>Category :</span>Women, T-Shirt, Crop-Top
        </p>
        <p className="productdisplay-right-category">
          <span>Tags :</span>Modern, Latest
        </p>
      </div>
    </div>
  );
};
