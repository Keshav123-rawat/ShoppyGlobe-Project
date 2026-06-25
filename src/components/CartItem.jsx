import PropTypes from "prop-types";

function CartItem({
  item,

  increase,

  decrease,

  remove,

  cleanPrice,
}) {
  return (
    <div className="row">
      <div className="product">
        <img src={item.image} alt="" />

        <div>
          <h3>{item.title}</h3>

          <p>
            Size:
            {item.size || "9"}| Color:
            {item.color || "Black"}
          </p>
        </div>
      </div>

      <div>${cleanPrice(item.price)}</div>

      <div className="qty">
        <button onClick={() => decrease(item.id)}>−</button>

        <span>{item.qty}</span>

        <button onClick={() => increase(item.id)}>*</button>
      </div>

      <div>${(cleanPrice(item.price) * item.qty).toFixed(2)}</div>

      <div>
        <button className="x" onClick={() => remove(item.id)}>
          ×
        </button>
      </div>
    </div>
  );
}
CartItem.propTypes = {
  item: PropTypes.object.isRequired,

  increase: PropTypes.func.isRequired,

  decrease: PropTypes.func.isRequired,

  remove: PropTypes.func.isRequired,

  cleanPrice: PropTypes.func.isRequired,
};

export default CartItem;
