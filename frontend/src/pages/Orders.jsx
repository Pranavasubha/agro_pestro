import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Orders() {

  const [orders, setOrders] = useState([]);
  const [feedbacks, setFeedbacks] = useState({}); // { order_id: { rating, comment } }

  const farmerId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`http://localhost:8000/farmer-orders/${farmerId}`)
      .then((res) => res.json())
      .then(async (data) => {
        setOrders(data);

        // Fetch feedback for each order
        const feedbackMap = {};
        await Promise.all(
          data.map(async (order) => {
            try {
              const res = await fetch(`http://localhost:8000/feedback/${order.order_id}`);
              const fb = await res.json();
              if (fb.rating) {
                feedbackMap[order.order_id] = fb;
              }
            } catch (err) {
              console.log(err);
            }
          })
        );
        setFeedbacks(feedbackMap);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 min-h-screen bg-[#f4f7f2] p-6 overflow-auto">

        <h1 className="text-4xl font-bold text-green-900 mb-8">Orders 📦</h1>

        {orders.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl text-center">
            <h2 className="text-2xl font-semibold">No Orders Yet</h2>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div key={order.order_id} className="bg-white rounded-3xl p-6 shadow-sm">

                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{order.product_name}</h2>
                    <p className="text-gray-500 mt-1">Customer: {order.customer_name}</p>
                    <p className="text-gray-500">Phone: {order.customer_phone}</p>
                    <p className="text-gray-500">Quantity: {order.quantity}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-700">₹{order.total_price}</p>

                    <select
                      value={order.status}
                      onChange={async (e) => {
                        const newStatus = e.target.value;
                        try {
                          await fetch(`http://localhost:8000/update-order/${order.order_id}`, {
                            method: "PUT",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ status: newStatus }),
                          });
                          setOrders(orders.map((item) =>
                            item.order_id === order.order_id ? { ...item, status: newStatus } : item
                          ));
                        } catch (err) {
                          console.log(err);
                        }
                      }}
                      className="mt-3 border border-gray-300 rounded-xl px-4 py-2 font-semibold"
                    >
                      <option>Pending</option>
                      <option>Accepted</option>
                      <option>Packed</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                    </select>
                  </div>
                </div>

                {/* FEEDBACK SECTION */}
                {feedbacks[order.order_id] ? (
                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <p className="text-sm font-semibold text-gray-500 mb-2">Customer Feedback</p>

                    {/* STARS */}
                    <div className="flex gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-2xl ${star <= feedbacks[order.order_id].rating ? "text-yellow-400" : "text-gray-200"}`}
                        >
                          ★
                        </span>
                      ))}
                      <span className="text-gray-500 text-sm ml-2 mt-1">
                        {feedbacks[order.order_id].rating}/5
                      </span>
                    </div>

                    {feedbacks[order.order_id].comment && (
                      <p className="text-gray-600 bg-gray-50 rounded-2xl px-4 py-3 text-sm">
                        "{feedbacks[order.order_id].comment}"
                      </p>
                    )}
                  </div>
                ) : (
                  order.status === "Delivered" && (
                    <div className="mt-4 border-t border-gray-100 pt-4">
                      <p className="text-gray-400 text-sm">No feedback yet from customer.</p>
                    </div>
                  )
                )}

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
