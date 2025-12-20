import { useNavigate } from "react-router-dom";
import { products } from "../data/products";

const TrendingNow = () => {
  const navigate = useNavigate();

  // Always show exactly 6 shoes
  const trendingProducts = products.slice(0, 6);

  return (
    <section style={{ padding: "60px 20px" }}>
      <h2 style={{ fontSize: "26px", fontWeight: "700", marginBottom: "20px" }}>
        TRENDING NOW
      </h2>

      <div style={{ display: "flex", gap: "24px", overflowX: "auto" }}>
        {trendingProducts.map((item) => (
          <div
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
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
            {item.discount && (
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
                {item.discount}
              </div>
            )}

            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "contain",
              }}
            />

            <p style={{ fontWeight: "600", marginTop: "14px" }}>
              {item.name}
            </p>

            <div style={{ marginTop: "6px" }}>
              <span
                style={{
                  color: "#d32f2f",
                  fontWeight: "700",
                  marginRight: "8px",
                }}
              >
                {item.price}
              </span>
              {item.mrp && (
                <span
                  style={{
                    textDecoration: "line-through",
                    color: "#777",
                  }}
                >
                  {item.mrp}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingNow;
