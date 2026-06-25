// Custom hook for fetching products from API

import { useEffect, useState } from "react";

function useProducts() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);

  // Fetch product list and handle loading/error

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        setError(false);

        const res = await fetch("https://dummyjson.com/products");

        if (!res.ok) {
          throw new Error();
        }

        const data = await res.json();

        setProducts(data.products);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return {
    products,

    loading,

    error,
  };
}

export default useProducts;
