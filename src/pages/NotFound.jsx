import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      <section className="notfound">
        <div className="nf-card">
          <div className="nf-code">404</div>

          <h2>Page Not Found</h2>

          <p>The page you requested does not exist or may have been moved.</p>

          <small>Error Code : 404 | Route Not Available</small>

          <div className="nf-btns">
            <button onClick={() => navigate("/")}>GO HOME</button>

            <button className="outline" onClick={() => navigate(-1)}>
              GO BACK
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default NotFound;
