import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");

    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");

    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "cart",

      JSON.stringify(cart),
    );
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(
      "wishlist",

      JSON.stringify(wishlist),
    );
  }, [wishlist]);

  function addToCart(product) {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,

                qty: item.qty * product.qty,
              }
            : item,
        ),
      );
    } else {
      setCart([...cart, product]);
    }
  }

  function addWishlist(product) {
    const exist = wishlist.find((item) => item.id === product.id);

    if (exist) return;

    setWishlist([...wishlist, product]);
  }

  return (
    <CartContext.Provider
      value={{
        cart,

        setCart,

        addToCart,

        wishlist,

        addWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
