import React, { useContext } from "react";
import "./css/ShopCategory.css";
import { ShopContext } from "../Context/ShopContext";
import drop_icon from "../Components/Assets/arrow-down-sign-to-navigate.png";
import { Items } from "../Components/Items/Items"; // ✅ default export

const Shopcategory = (props) => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className="shop-category">
      <img
        className="shopcategory-banner"
        src={props.banner}
        alt=""
        width="100%"
      />

      <div className="shopcategory-indexsort">
        <p>
          <span>Showing 1-12</span> out of 36 products.
        </p>
        <div className="shopcategorysort">
          Sort by <img src={drop_icon} alt="" width="20px" height="20px" />
        </div>
      </div>

      <div className="shopcategory-products">
        {all_product.map((item) => {
          if (props.category === item.category) {
            return (
              <Items
                key={item.id}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            );
          } else {
            return null;
          }
        })}
      </div>
    </div>
  );
};

export default Shopcategory;
