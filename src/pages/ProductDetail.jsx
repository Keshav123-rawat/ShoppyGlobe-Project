import Header from "../components/Header";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

// Product details and add to cart logic

function ProductDetail() {
  const navigate = useNavigate();

  const { id } = useParams();

  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);

  const [related, setRelated] = useState([]);

  // Skeleton loading UI

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);

  const [mainImage, setMainImage] = useState("");

  const [selectedSize, setSelectedSize] = useState("9");

  const [selectedColor, setSelectedColor] = useState("Black");

  const [qty, setQty] = useState(1);

  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);

        setError(false);

        const res = await fetch(`https://dummyjson.com/products/${id}`);

        if (!res.ok) {
          throw new Error();
        }

        const data = await res.json();

        setProduct(data);

        setMainImage(data.thumbnail);

        const rel = await fetch("https://dummyjson.com/products");

        const relData = await rel.json();

        setRelated(
          relData.products

            .filter((item) => item.id !== data.id)

            .slice(0, 4),
        );
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <>
        <Header />

        <section className="pd">
          <div className="left">
            <div className="thumbs">
              <div
                className="s-line"
                style={{ width: "90px", height: "90px" }}
              />

              <div
                className="s-line"
                style={{ width: "90px", height: "90px" }}
              />

              <div
                className="s-line"
                style={{ width: "90px", height: "90px" }}
              />
            </div>

            <div className="main-image">
              <div
                className="skeleton-img"
                style={{ height: "650px", borderRadius: "20px" }}
              />
            </div>
          </div>

          <div className="right">
            <div className="s-line big" />

            <div className="s-line" />

            <div className="s-line" />

            <div className="s-line" />

            <div className="s-btn" />
          </div>
        </section>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />

        <div className="nf-card">
          <h1>⚠️</h1>

          <h2>Failed To Load Product</h2>

          <button onClick={() => navigate("/")}>GO HOME</button>
        </div>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Header />

        <div
          style={{
            padding: "120px",
            textAlign: "center",
          }}
        >
          <h1>Product Not Found</h1>
        </div>
      </>
    );
  }

  const images = [product.thumbnail, product.thumbnail, product.thumbnail];

  // Static customer reviews

  const reviews = [
    {
      name: "Aarav",

      star: "★★★★★",

      text: "Amazing quality and premium feel.",
    },

    {
      name: "Sophia",

      star: "★★★★☆",

      text: "Loved the product.",
    },

    {
      name: "Rohan",

      star: "★★★★★",

      text: "Worth every penny.",
    },
  ];

  return (
    <>
      <Header />

      <div className="breadcrumb" onClick={() => navigate("/")}>
        ← Back To Home
      </div>

      <section className="pd">
        <div className="left">
          <div className="thumbs">
            {images.map((img, index) => (
              <img
                loading="lazy"
                key={index}
                src={img}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>

          <div className="main-image">
            <img loading="lazy" src={mainImage} />
          </div>
        </div>

        <div className="right">
          <h1>{product.title}</h1>

          <div className="rating">⭐⭐⭐⭐⭐ (4.7)</div>

          <div className="price">${product.price}</div>

          <p>{product.description}</p>

          <h4>Size</h4>

          <div className="sizes">
            {["7", "8", "9", "10"].map((size) => (
              <button
                key={size}
                className={selectedSize === size ? "active" : ""}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          <h4>Color</h4>

          <div className="colors">
            <div
              className={selectedColor === "Gray" ? "circle active" : "circle"}
              style={{ background: "#8a8a8a" }}
              onClick={() => setSelectedColor("Gray")}
            />

            <div
              className={
                selectedColor === "Purple" ? "circle active" : "circle"
              }
              style={{ background: "#7661ff" }}
              onClick={() => setSelectedColor("Purple")}
            />

            <div
              className={selectedColor === "White" ? "circle active" : "circle"}
              style={{ background: "#fff" }}
              onClick={() => setSelectedColor("White")}
            />
          </div>

          <div className="cart-row">
            <div className="qty">
              <button onClick={() => qty > 1 && setQty(qty - 1)}>−</button>

              <span>{qty}</span>

              <button onClick={() => setQty(qty + 1)}>*</button>
            </div>

            <button
              className="cart"
              onClick={() => {
                dispatch(
                  addToCart({
                    id: product.id,

                    title: product.title,

                    price: product.price,

                    image: product.thumbnail,

                    qty,

                    size: selectedSize,

                    color: selectedColor,
                  }),
                );

                setAdded(true);

                setTimeout(() => {
                  setAdded(false);
                }, 1500);
              }}
            >
              {added ? "✓ ADDED" : "ADD TO CART"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetail;
