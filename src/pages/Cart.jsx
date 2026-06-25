
// Shopping cart using Redux
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setCart, removeFromCart } from "../redux/cartSlice";
import CartItem from "../components/CartItem";

function Cart() {
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart.cart);

  const dispatch = useDispatch();

  // Increase product quantity

  function increase(id) {
    dispatch(
      setCart(
        cart.map((item) =>
          item.id === id
            ? {
                ...item,

                qty: item.qty + 1,
              }
            : item,
        ),
      ),
    );
  }

  function decrease(id) {
    dispatch(
      setCart(
        cart.map((item) =>
          item.id === id && item.qty > 1
            ? {
                ...item,

                qty: item.qty - 1,
              }
            : item,
        ),
      ),
    );
  }



  // Remove item from cart
  function remove(id) {
    dispatch(removeFromCart(id));
  }

  function cleanPrice(price) {
    return Number(
      String(price).replace(
        "$",

        "",
      ),
    );
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + cleanPrice(item.price) * item.qty,

    0,
  );

  const tax = 10;

  const total = subtotal + tax;

  return (
    <>
      <Header />

      <section className="cart-ui">
        <div className="cart-table">
          <h2>YOUR CART</h2>

          {cart.length === 0 ? (
            <div>
              <h3>Cart Empty 🛒</h3>

              <p>Add products to continue shopping</p>
            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                increase={increase}
                decrease={decrease}
                remove={remove}
                cleanPrice={cleanPrice}
              />
            ))
          )}

          <button className="continue" onClick={() => navigate("/")}>
            ← CONTINUE SHOPPING
          </button>
        </div>

        <div className="summary-card">
          <h2>ORDER SUMMARY</h2>

          <div>
            Subtotal
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div>
            Shipping
            <span>$0</span>
          </div>

          <div>
            Tax
            <span>$10</span>
          </div>

          <hr />

          <div className="final">
            Total
            <span>${total.toFixed(2)}</span>
          </div>

          <button onClick={() => navigate("/checkout")}>
            PROCEED TO CHECKOUT
          </button>
        </div>
      </section>
    </>
  );
}

export default Cart;
