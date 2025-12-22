import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/axios";

const TrendingNow = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrendingProducts();
  }, []);

  const fetchTrendingProducts = async () => {
    try {
      const { data } = await api.get("/product/products");
      const allProducts = data.Products || data.products || [];
      // Show first 6 products
      setProducts(allProducts.slice(0, 6));
    } catch (error) {
      console.error("Error fetching trending products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section style={{ padding: "60px 20px" }}>
        <h2 style={{ fontSize: "26px", fontWeight: "700", marginBottom: "20px" }}>
          TRENDING NOW
        </h2>
        <div style={{ textAlign: "center", color: "#999" }}>
          Loading products...
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section style={{ padding: "60px 20px" }}>
        <h2 style={{ fontSize: "26px", fontWeight: "700", marginBottom: "20px" }}>
          TRENDING NOW
        </h2>
        <div style={{ textAlign: "center", color: "#999" }}>
          No products available
        </div>
      </section>
    );
  }

  return (
    <section style={{ padding: "60px 20px" }}>
      <h2 style={{ fontSize: "26px", fontWeight: "700", marginBottom: "20px" }}>
        TRENDING NOW
      </h2>

      <div style={{ display: "flex", gap: "24px", overflowX: "auto" }}>
        {products.map((item) => {
          const price = item.variants?.[0]?.price || item.price || 0;
          const image = item.imageUrl?.[0] || item.media?.[0] || item.image;
          const originalPrice = item.originalPrice || 0;
          const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

          return (
            <div
              key={item._id || item.id}
              onClick={() => navigate(`/product/${item.slug || item._id || item.id}`)}
              style={{
                minWidth: "270px",
                background: "#fff",
                padding: "14px",
                borderRadius: "6px",
                position: "relative",
                cursor: "pointer",
              }}
            >
              {/* Discount Badge */}
              {discount > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    background: "#b11226",
                    color: "#fff",
                    padding: "4px 10px",
                    fontSize: "14px",
                    fontWeight: "600",
                    borderRadius: "4px",
                  }}
                >
                  -{discount}%
                </div>
              )}

              <img
                src={image || "/placeholder-shoe.jpg"}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "contain",
                  backgroundColor: "#f5f5f5",
                  borderRadius: "4px",
                }}
              />

              <p style={{ fontWeight: "600", marginTop: "14px", fontSize: "14px" }}>
                {item.title}
              </p>

              <div style={{ marginTop: "6px" }}>
                <span
                  style={{
                    color: "#d32f2f",
                    fontWeight: "700",
                    marginRight: "8px",
                  }}
                >
                  ₹{price.toFixed(0)}
                </span>
                {originalPrice > 0 && (
                  <span
                    style={{
                      textDecoration: "line-through",
                      color: "#777",
                      fontSize: "12px",
                    }}
                  >
                    ₹{originalPrice.toFixed(0)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TrendingNow;
