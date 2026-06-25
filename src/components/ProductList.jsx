import { useNavigate } from "react-router-dom";
import ProductItem from "./ProductItem";
import PropTypes from "prop-types";

function ProductList({ products }) {
  const navigate = useNavigate();

  return (
    <div className="grid">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
}

ProductList.propTypes = {
  products: PropTypes.array.isRequired,
};

export default ProductList;
