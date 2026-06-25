import PropTypes from "prop-types";

import { useNavigate } from "react-router-dom";

function ProductItem({ product }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/product/${product.id}`)}>
      <img src={product.thumbnail} />

      <div className="card-body">
        <span>★★★★★</span>

        <h3>{product.title}</h3>

        <div className="price">${product.price}</div>

        <button>Add To Cart</button>
      </div>
    </div>
  );
}

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),

    title: PropTypes.string,

    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),

    thumbnail: PropTypes.string,
  }).isRequired,
};

export default ProductItem;
