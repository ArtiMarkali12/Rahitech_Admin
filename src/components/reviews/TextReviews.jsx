import { useEffect, useState } from "react";
import "./TextReviews.css";

const API = `${import.meta.env.VITE_API_BASE_URL}/api/text-reviews/admin`;

export default function TextReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchReviews();
    // eslint-disable-next-line
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await fetch(API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch reviews");

      const result = await res.json();
      setReviews(result.data || []);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteReview = async (id) => {
    if (!window.confirm("Delete this review?")) return;

    try {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Delete failed");

      fetchReviews();
    } catch (err) {
      alert(err.message);
    }
  };

  if (!token) {
    return <p className="error">Unauthorized – Please login</p>;
  }

  return (
    <div className="text-reviews">
      <h2>Text Reviews</h2>

      {loading ? (
        <p>Loading...</p>
      ) : reviews.length === 0 ? (
        <p>No text reviews available.</p>
      ) : (
        <div className="review-list">
          {reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <h4>{review.name}</h4>
                <span className="rating">⭐ {review.rating}</span>
              </div>

              <p className="review-text">{review.description}</p>

              <div className="review-footer">
                <span>{review.domain}</span>
                <span>{review.date}</span>
              </div>

              <button
                className="btn-delete"
                onClick={() => deleteReview(review._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
