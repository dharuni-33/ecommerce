import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const UserProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const selectedCategory = queryParams.get("category");

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/api/products");

      if (res.data.status === "success") {
        setProducts(res.data.products);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = async (itemid) => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/cart/add",
        {
          itemid: itemid,
          quantity: 1,
        },
        {
          withCredentials: true,
        }
      );

      alert(res.data.message || "Added to cart");
      navigate("/cart");
    } catch (error) {
      alert(error.response?.data?.message || "Add cart failed");
    }
  };

  const filteredProducts = products.filter((item) => {
    const searchText = search.toLowerCase();

    const matchSearch =
      item.itemname?.toLowerCase().includes(searchText) ||
      item.category?.toLowerCase().includes(searchText);

    const matchCategory = selectedCategory
      ? item.category?.toLowerCase() === selectedCategory.toLowerCase()
      : true;

    return matchSearch && matchCategory;
  });

  return (
    <div className="container mt-4">
      <h2>
        {selectedCategory ? selectedCategory + " Products" : "Products"}
      </h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">
        {filteredProducts.map((item) => (
          <div className="col-md-4 mb-4" key={item.itemid}>
            <div className="card h-100">
              <img
                src={item.image}
                className="card-img-top"
                alt={item.itemname}
                style={{
                  height: "250px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">
                <p className="text-muted">{item.category}</p>

                <h5>{item.itemname}</h5>

                <p>{item.item_desc}</p>

                <h6>₹ {item.price}</h6>

                <button
                  className="btn btn-primary me-2"
                  onClick={() => navigate(`/product/${item.itemid}`)}
                >
                  View Details
                </button>

                <button
                  className="btn btn-success me-2"
                  onClick={() => addToCart(item.itemid)}
                >
                  Add Cart
                </button>

                <button
                  className="btn btn-warning"
                  onClick={() => navigate(`/product/${item.itemid}`)}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <h4 className="text-center">No products found</h4>
        )}
      </div>
    </div>
  );
};

export default UserProducts;