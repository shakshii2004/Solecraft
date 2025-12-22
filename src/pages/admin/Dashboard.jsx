import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalCategories: 0,
    recentOrders: [],
  });
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    fetchDashboardData();
  }, [location.pathname]);

  const fetchDashboardData = async () => {
    try {
      const [productsRes, ordersRes, categoriesRes] = await Promise.allSettled([
        api.get("/product/products"),
        api.get("/order/admin/orders"),
        api.get("/cat/admin"),
      ]);

      console.log("Products Response:", productsRes);
      console.log("Orders Response:", ordersRes);
      console.log("Categories Response:", categoriesRes);

      const products =
        productsRes.status === "fulfilled"
          ? productsRes.value.data.Products ||
            productsRes.value.data.products ||
            []
          : [];

      const orders =
        ordersRes.status === "fulfilled"
          ? ordersRes.value.data.Allorders ||
            ordersRes.value.data.orders ||
            []
          : [];

      const categories =
        categoriesRes.status === "fulfilled"
          ? categoriesRes.value.data.AllCats || []
          : [];

      if (productsRes.status === "rejected")
        console.error("Products fetch failed:", productsRes.reason);
      if (ordersRes.status === "rejected")
        console.error("Orders fetch failed:", ordersRes.reason);
      if (categoriesRes.status === "rejected")
        console.error("Categories fetch failed:", categoriesRes.reason);

      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalCategories: categories.length,
        recentOrders: orders.slice(0, 5),
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-12">
          <div className="text-gray-900 text-xl">Loading dashboard...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Manage your e-commerce platform
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">
              {stats.totalProducts}
            </h3>
            <p className="text-gray-600 text-sm mt-1">Total Products</p>
            <Link
              to="/admin/products"
              className="text-sm text-gray-900 hover:underline mt-2 inline-block"
            >
              Manage products →
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">
              {stats.totalOrders}
            </h3>
            <p className="text-gray-600 text-sm mt-1">Total Orders</p>
            <Link
              to="/admin/orders"
              className="text-sm text-gray-900 hover:underline mt-2 inline-block"
            >
              View orders →
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">
              {stats.totalCategories}
            </h3>
            <p className="text-gray-600 text-sm mt-1">Total Categories</p>
            <Link
              to="/admin/categories"
              className="text-sm text-gray-900 hover:underline mt-2 inline-block"
            >
              Manage categories →
            </Link>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Orders</h2>
            <Link
              to="/admin/orders"
              className="text-sm text-gray-600 hover:text-gray-900 font-medium"
            >
              View all →
            </Link>
          </div>

          {stats.recentOrders.length === 0 ? (
            <p className="text-gray-600 text-center py-8">
              No orders yet. Come back when you have some!
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Order Number
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Date
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Total
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr
                      key={order._id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="py-3 px-4 text-gray-900 font-medium">
                        #{order.orderNumber}
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-gray-900 font-semibold">
                        ₹{order.totalAmount?.toFixed(2) || "0"}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            order.paymentStatus === "completed" ||
                            order.paymentStatus === "paid"
                              ? "bg-green-100 text-green-800"
                              : order.paymentStatus === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
