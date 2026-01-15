import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../../components/products/ProductCard";

const Store = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!searchQuery) return;

    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `http://localhost:3000/gcrown/api/v1/customer/product/search?q=${searchQuery}`,
          { credentials: "include" }
        );

        const data = await res.json();

        if (data?.success) {
          setProducts(data.data.data);
        } else {
          setProducts([]);
          setError("No products found");
        }
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [searchQuery]);

  return (
    <section className="bg-[#FFF9E9] min-h-screen px-6 py-10">
      <h1 className="text-3xl font-serif text-[#1C3A2C] mb-6 text-center">
        {searchQuery
          ? `Search results for "${searchQuery}"`
          : "All Products"}
      </h1>

      {/* 🔄 LOADER */}
      {loading && (
        <p className="text-center text-lg text-gray-500">Loading...</p>
      )}

      {/* ❌ EMPTY STATE */}
      {!loading && products.length === 0 && (
        <p className="text-center text-lg text-gray-500">
          No products found.
        </p>
      )}

      {/* ✅ RESULTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Store;
