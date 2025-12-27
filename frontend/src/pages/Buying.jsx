import React, { useState, useEffect } from "react";
import ProductDetailModal from "../components/ProductDetailModal";

// Sample products list
const initialProducts = [];

const getImageUrl = (url) => {
  if (!url) return "https://via.placeholder.com/300x200?text=No+Image";

  if (url.includes("postimg.cc/") && !url.includes("i.postimg.cc/")) {
    const parts = url.split("/");
    const identifier = parts[parts.length - 1];
    return `https://i.postimg.cc/${identifier}.jpg`;
  }

  return url;
};

export default function Buying() {
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [activeProduct, setActiveProduct] = useState(null);

  const categories = ["All", "Books", "Gadgets", "Notes", "Courses", "Music", "Electronics", "Apparel", "Sports", "Furniture", "Dorm Essentials", "Services", "Other"];

  // Load products from localStorage on component mount
  useEffect(() => {
    const loadProducts = () => {
      const savedListings = localStorage.getItem('listings');
      if (savedListings) {
        try {
          const listings = JSON.parse(savedListings);
          setProducts(listings);
        } catch (error) {
          console.error('Error loading listings:', error);
          setProducts(initialProducts);
        }
      }
    };

    loadProducts();

    // Listen for storage changes (if user opens multiple tabs)
    window.addEventListener('storage', loadProducts);
    return () => window.removeEventListener('storage', loadProducts);
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "All" || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-6">CampusKART - Buy Items</h1>

      <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 rounded-lg bg-gray-800 border border-gray-600 text-white w-full md:w-1/2"
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="p-2 rounded-lg bg-gray-800 border border-gray-600 text-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-gray-900 p-4 rounded-lg shadow-lg cursor-pointer hover:scale-105 transition"
            onClick={() => setActiveProduct(product)}
          >
            <img
              src={getImageUrl(product.imageUrl)}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
              onError={(e) => {
                e.currentTarget.src = "https://via.placeholder.com/300x200?text=Image+Not+Found";
                console.error(`Failed to load image: ${product.imageUrl}`);
              }}
            />
            <h3 className="text-white font-bold text-lg">{product.name}</h3>
            <p className="text-gray-400 text-sm">{product.price}</p>
            <p className="text-gray-500 text-xs mt-2">Click for details</p>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-xl">No products found matching your criteria</p>
        </div>
      )}
      {activeProduct && (
        <ProductDetailModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
        />
      )}
    </div>
  );
}