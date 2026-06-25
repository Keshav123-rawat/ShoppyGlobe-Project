import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import useProducts from "../hooks/useProducts";
import { useDispatch } from "react-redux";
import { setSearch } from "../redux/searchSlice";
import ProductList from "../components/ProductList";

function Home() {
  const navigate = useNavigate();

  const { products, loading, error } = useProducts();

  const search = useSelector((state) => state.search.value);

  const filtered = products.filter((item) =>
    item.title

      .toLowerCase()

      .includes(search.toLowerCase()),
  );

  if (loading)
    return (
      <>
        <Header />

        <section className="products">
          <h2>Trending Products</h2>

          <div className="skeleton-grid">
            {Array(8)
              .fill()

              .map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton-img" />

                  <div className="skeleton-body">
                    <div className="s-line" />

                    <div className="s-line big" />

                    <div className="s-line small" />

                    <div className="s-btn" />
                  </div>
                </div>
              ))}
          </div>
        </section>
      </>
    );

  if (error)
    return (
      <>
        <Header />

        <div className="nf-card">
          <h1>⚠️</h1>

          <h2>Failed To Load</h2>
        </div>
      </>
    );

  return (
    <>
      <Header />

      {search ? (
        <section className="search-page">
          {filtered.length === 0 ? (
            <div className="nf-card">
              <h1>404</h1>

              <h2>No Product Found</h2>

              <p>Try another search</p>

              <button
                onClick={() => {
                  window.location.href = "/";
                }}
              >
                GO HOME
              </button>
            </div>
          ) : (
            <>
              <h2 className="search-title">Results For :{search}</h2>

              <ProductList products={filtered} />
            </>
          )}
        </section>
      ) : (
        <>
          <section className="hero">
            <div className="hero-text">
              <span className="badge">NEW ARRIVAL</span>

              <h1>Upgrade Your Style With Premium Collections</h1>

              <p>Discover luxury shopping</p>
            </div>

            <div className="hero-image">
              <img
                loading="lazy"
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1600&q=80"
              />
            </div>
          </section>

          <section className="products">
            <h2>Trending Products</h2>

            <div className="grid">
              {products

                .slice(0, 8)

                .map((product) => (
                  <div
                    key={product.id}
                    className="card"
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    <img loading="lazy" src={product.thumbnail} />

                    <div className="card-body">
                      <span>★★★★★</span>

                      <h3>{product.title}</h3>

                      <div className="price">${product.price}</div>

                      <button>Add To Cart</button>
                    </div>
                  </div>
                ))}
            </div>
          </section>

          <section className="category">
            <h2>Shop by Category</h2>

            <div className="category-grid">
              <div className="category-card">
                <h3>Fashion</h3>
              </div>

              <div className="category-card">
                <h3>Electronics</h3>
              </div>

              <div className="category-card">
                <h3>Accessories</h3>
              </div>
            </div>
          </section>
        </>
      )}

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h2>ShoppyGlobe</h2>

            <p>
              Premium shopping experience with modern products and stylish
              collections.
            </p>
          </div>

          <div>
            <h4>Shop</h4>

            <p>New Arrivals</p>

            <p>Products</p>

            <p>Trending</p>
          </div>

          <div>
            <h4>Company</h4>

            <p>About</p>

            <p>Careers</p>

            <p>Contact</p>
          </div>

          <div>
            <h4>Support</h4>

            <p>Help Center</p>

            <p>Privacy</p>

            <p>Terms</p>
          </div>
        </div>

        <div className="copyright">
          © 2026 ShoppyGlobe — All Rights Reserved
        </div>
      </footer>
    </>
  );
}

export default Home;
