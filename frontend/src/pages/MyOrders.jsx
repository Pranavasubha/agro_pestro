import { useEffect, useState } from "react";
import ConsumerSidebar from "../components/ConsumerSidebar";

function MyOrders() {

  const [collapsed, setCollapsed] = useState(false);
  const [orders, setOrders] = useState([]);
  const [ratingModal, setRatingModal] = useState(null); // { order_id, product_name }
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submittedOrders, setSubmittedOrders] = useState([]);

  const customerId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`http://localhost:8000/customer-orders/${customerId}`)
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmitFeedback = async () => {
    if (rating === 0) {
      alert("Please select a star rating!");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/submit-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          order_id: ratingModal.order_id,
          customer_id: parseInt(customerId),
          rating,
          comment,
        }),
      });

      const data = await res.json();
      alert(data.message);
      setSubmittedOrders([...submittedOrders, ratingModal.order_id]);
      setRatingModal(null);
      setRating(0);
      setComment("");
    } catch (err) {
      console.log(err);
      alert("Failed to submit feedback");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f4f7f2]">
      <ConsumerSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className={`transition-all duration-300 p-8 w-full ${collapsed ? "ml-[70px]" : "ml-[280px]"}`}>
        <div className="min-h-screen bg-[#f5f7f2] p-10">

          <h1 className="text-4xl font-bold text-green-900 mb-8">My Orders 🛍</h1>

          {orders.length === 0 ? (
            <div className="bg-white p-10 rounded-3xl text-center">
              <h2 className="text-2xl font-semibold">No Orders Found</h2>
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => (
                <div
                  key={order.order_id}
                  className="bg-white rounded-3xl p-5 shadow-sm flex items-center gap-5"
                >
                  <img
                    src={order.image}
                    alt={order.product_name}
                    className="w-32 h-32 rounded-2xl object-cover"
                    onError={(e) => { e.target.src = "https://via.placeholder.com/128?text=No+Image"; }}
                  />

                  <div className="flex-1">
                    <h2 className="text-2xl font-bold">{order.product_name}</h2>
                    <p className="text-gray-500 mt-2">Quantity: {order.quantity}</p>
                    <p className="text-green-700 text-xl font-bold mt-2">₹{order.total_price}</p>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <div className={`px-5 py-3 rounded-2xl font-semibold ${
                      order.status === "Delivered"
                        ? "bg-green-700 text-white"
                        : "bg-green-100 text-green-700"
                    }`}>
                      {order.status}
                    </div>

                    {/* Show rating button only if Delivered */}
                    {order.status === "Delivered" && !submittedOrders.includes(order.order_id) && (
                      <button
                        onClick={() => setRatingModal({ order_id: order.order_id, product_name: order.product_name })}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-5 py-2 rounded-2xl font-semibold transition text-sm"
                      >
                        ⭐ Rate & Review
                      </button>
                    )}

                    {submittedOrders.includes(order.order_id) && (
                      <div className="text-green-600 font-semibold text-sm">
                        ✅ Feedback Submitted
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RATING MODAL */}
      {ratingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-8 w-[420px] shadow-2xl">

            <h2 className="text-2xl font-bold text-green-900 mb-1">Rate & Review</h2>
            <p className="text-gray-500 mb-6">{ratingModal.product_name}</p>

            {/* STARS */}
            <div className="flex gap-2 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-4xl transition ${star <= rating ? "text-yellow-400" : "text-gray-300"}`}
                >
                  ★
                </button>
              ))}
            </div>

            {/* COMMENT */}
            <textarea
              rows="3"
              placeholder="Write your feedback (optional)..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border border-gray-300 rounded-2xl p-4 outline-none mb-5 resize-none"
            />

            <div className="flex gap-3">
              <button
                onClick={handleSubmitFeedback}
                className="flex-1 bg-green-700 hover:bg-green-800 text-white py-3 rounded-2xl font-semibold transition"
              >
                Submit
              </button>
              <button
                onClick={() => { setRatingModal(null); setRating(0); setComment(""); }}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-2xl font-semibold transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyOrders;
