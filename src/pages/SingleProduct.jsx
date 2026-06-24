import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function SingleProduct() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState("");
  const [review, setReview] = useState("");

  async function getSingleProduct() {
    try {
      const res = await axios.get(
        `http://127.0.0.1:5000/api/items/${id}`,
        { withCredentials: true }
      );

      setProduct(res.data.item);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  const getReviews = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:5000/api/reviews/${id}`
      );

      setReviews(res.data.reviews || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const addReview = async () => {
    try {
      if (!rating || !review) {
        alert("Please select rating and write review");
        return;
      }

      const res = await axios.post(
        `http://127.0.0.1:5000/api/add-review/${id}`,
        {
          rating: rating,
          review_text: review,
        },
        { withCredentials: true }
      );

      alert(res.data.message);
      getReviews();
      setRating("");
      setReview("");
    } catch (error) {
      alert(error.response?.data?.message || "Review not added");
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getSingleProduct();
    getReviews();
  }, [id]);

  if (!product) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-md-6">
          <img
            src={product.image_url || product.image}
            alt={product.itemname}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-md-6">
          <h2>{product.itemname}</h2>

          <div className="mt-3">
            <h5>Description</h5>
            <p>
              {product.item_desc ||
                "Elevate your everyday style with this premium men's shirt, crafted from high-quality fabric for maximum comfort and durability. Designed with a modern fit and elegant detailing, this shirt is perfect for casual outings, office wear, and special occasions."}
            </p>
          </div>

          <div className="mt-3">
            <h5>About Product</h5>
            <p>
              {product.item_about ||
                "This stylish men's shirt features a soft-touch fabric, durable stitching, breathable material, and a comfortable fit. It pairs easily with jeans, trousers, or chinos, making it a versatile addition to your wardrobe."}
            </p>
          </div>

          <h3>₹ {product.price}</h3>

          <p>
            <strong>Quantity:</strong> {product.quantity}
          </p>

          <p>
            <strong>Category:</strong> {product.category}
          </p>

          <hr />

          <h4>Add Review</h4>

          <select
            className="form-control mb-2"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="">Select Rating</option>
            <option value="1">1 Star</option>
            <option value="2">2 Star</option>
            <option value="3">3 Star</option>
            <option value="4">4 Star</option>
            <option value="5">5 Star</option>
          </select>

          <textarea
            className="form-control mb-2"
            placeholder="Write review..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />

          <button className="btn btn-primary mb-3" onClick={addReview}>
            Add Review
          </button>

          <hr />

          <h4>Reviews</h4>

          {reviews.length === 0 ? (
            <p>No Reviews Yet</p>
          ) : (
            reviews.map((r, index) => (
              <div key={index} className="border rounded p-3 mb-2">
                <h6>⭐ {r.rating}/5</h6>
                <p>{r.review_text}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;