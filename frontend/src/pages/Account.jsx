import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { API_URL } from "../config";

function Account() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    fetch(`${API_URL}/api/orders/myorders`, {
      headers: { Authorization: `Bearer ${userInfo.token}` },
    })
      .then((res) => res.json())
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .catch(() => {});
    // eslint-disable-next-line
  }, []);

  if (!userInfo) return null;

  const totalSpent = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const recent = orders.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile */}
          <div className="bg-white rounded-2xl shadow-sm p-6 h-fit text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center text-white text-3xl font-bold">
              {userInfo.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-xl font-bold text-gray-900 mt-4">
              {userInfo.name}
            </h2>
            <p className="text-gray-500 text-sm">{userInfo.email}</p>
            <span className="inline-block mt-3 text-xs font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full capitalize">
              {userInfo.role}
            </span>
          </div>

          <div className="md:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl shadow-sm p-5 text-center">
                <p className="text-2xl font-extrabold text-gray-900">
                  {orders.length}
                </p>
                <p className="text-xs text-gray-500 mt-1">Orders</p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm p-5 text-center">
                <p className="text-2xl font-extrabold text-gray-900">
                  {delivered}
                </p>
                <p className="text-xs text-gray-500 mt-1">Delivered</p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm p-5 text-center">
                <p className="text-2xl font-extrabold text-gray-900">
                  Rs. {totalSpent}
                </p>
                <p className="text-xs text-gray-500 mt-1">Total Spent</p>
              </div>
            </div>

            {/* Recent orders */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-gray-900">Recent Orders</h2>
                <Link to="/orders" className="text-sm text-purple-600">
                  View all
                </Link>
              </div>

              {recent.length === 0 ? (
                <p className="text-gray-500 text-sm">No orders yet.</p>
              ) : (
                recent.map((o) => (
                  <div
                    key={o._id}
                    className="flex justify-between items-center border-t py-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">
                        Order #{o._id.slice(-6).toUpperCase()}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {new Date(o.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="text-xs bg-gray-100 px-3 py-1 rounded-full">
                      {o.status}
                    </span>
                    <span className="font-bold">Rs. {o.totalPrice}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;