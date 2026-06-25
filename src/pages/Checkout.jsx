import Header from "../components/Header";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setCart } from "../redux/cartSlice";

// Checkout and order placement

function Checkout() {
  const cart = useSelector((state) => state.cart.cart);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [success, setSuccess] = useState(false);

  const [error, setError] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "",
    payment: "",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(String(item.price).replace("$", "")) * item.qty,

    0,
  );

  const shipping = 10;

  const tax = 10;

  const total = subtotal + shipping + tax;

  // Validate fields and place order

  function placeOrder() {
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.country ||
      !form.payment
    ) {
      setError(true);

      setTimeout(() => {
        setError(false);
      }, 2200);

      return;
    }

    if (cart.length === 0) {
      return;
    }

    setSuccess(true);

    setTimeout(() => {
      dispatch(setCart([]));

      localStorage.removeItem("cart");

      navigate("/");
    }, 2500);
  }

  return (
    <>
      <Header />

      {error && (
        <div className="order-popup">
          <div className="popup-card">
            <div
              className="tick"
              style={{
                background: "#ff5b5b",
              }}
            >
              !
            </div>

            <h2>Fill Required Details</h2>

            <p>Please complete all required fields</p>
          </div>
        </div>
      )}

      {success && (
        <div className="order-popup">
          <div className="popup-card">
            <div className="tick">✓</div>

            <h2>Order Placed</h2>

            <p>Your order has been confirmed ❤️</p>
          </div>
        </div>
      )}

      <section className="checkout">
        <div className="billing">
          <h2>CHECKOUT</h2>

          <h4>BILLING DETAILS</h4>

          <input
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            placeholder="Full Name *"
          />

          <input
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            placeholder="Email Address *"
          />

          <input
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value,
              })
            }
            placeholder="Phone Number *"
          />

          <input
            value={form.address}
            onChange={(e) =>
              setForm({
                ...form,
                address: e.target.value,
              })
            }
            placeholder="Address *"
          />

          <input placeholder="Apartment, suite, etc." />

          <input
            value={form.city}
            onChange={(e) =>
              setForm({
                ...form,
                city: e.target.value,
              })
            }
            placeholder="City *"
          />

          <input placeholder="State / Province" />

          <input placeholder="Zip / Postal Code" />

          <select
            value={form.country}
            onChange={(e) =>
              setForm({
                ...form,

                country: e.target.value,
              })
            }
          >
            <option value="">Select Country *</option>

            <option>India</option>

            <option>USA</option>
          </select>

          <label className="save">
            <input type="checkbox" />
            Save this information
          </label>
        </div>

        <div className="payment">
          <h4>PAYMENT METHOD</h4>

          <label>
            <input
              type="radio"
              name="pay"
              value="card"
              onChange={(e) =>
                setForm({
                  ...form,

                  payment: e.target.value,
                })
              }
            />
            Credit / Debit Card
          </label>

          <input placeholder="Card Number" />

          <input placeholder="Name on Card" />

          <div className="double">
            <input placeholder="MM / YY" />

            <input placeholder="CVV" />
          </div>

          <label>
            <input
              type="radio"
              name="pay"
              value="paypal"
              onChange={(e) =>
                setForm({
                  ...form,

                  payment: e.target.value,
                })
              }
            />
            PayPal
          </label>

          <label>
            <input
              type="radio"
              name="pay"
              value="cod"
              onChange={(e) =>
                setForm({
                  ...form,

                  payment: e.target.value,
                })
              }
            />
            Cash on Delivery
          </label>
        </div>

        <div className="summary">
          <h4>ORDER SUMMARY</h4>

          {cart.length === 0 ? (
            <p>No Products</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="item">
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                  }}
                >
                  <img
                    loading="lazy"
                    src={item.image}
                    style={{
                      width: "54px",
                      height: "54px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />

                  <div>
                    <div>{item.title}</div>

                    <small>
                      Qty:
                      {item.qty}
                    </small>
                  </div>
                </div>

                <span>
                  $
                  {(
                    Number(String(item.price).replace("$", "")) * item.qty
                  ).toFixed(2)}
                </span>
              </div>
            ))
          )}

          <hr />

          <div className="item">
            <span>Subtotal</span>

            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="item">
            <span>Shipping</span>

            <span>$10</span>
          </div>

          <div className="item">
            <span>Tax</span>

            <span>$10</span>
          </div>

          <div className="total">
            <span>Total</span>

            <span>${total.toFixed(2)}</span>
          </div>

          <button onClick={placeOrder}>PLACE ORDER</button>
        </div>
      </section>
    </>
  );
}

export default Checkout;
