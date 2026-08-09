import React, { useState, useEffect } from "react";
import ProductDetailModal from "../components/ProductDetailModal";
import CategoryDropdown from "../components/CategoryDropdown";

const API_URL = "http://localhost:5000/api/products";

const getImageUrl = (url) => {
  if (!url) return "https://via.placeholder.com/300x200?text=No+Image";
  return url;
};

export default function Buying() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [activeProduct, setActiveProduct] = useState(null);
  const [activeStore, setActiveStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = ["All", "Books", "Gadgets", "Notes", "Courses", "Music", "Electronics", "Apparel", "Sports", "Furniture", "Dorm Essentials", "Services", "Other"];

  // Fetch products from backend
  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const handleProductRemoved = (event) => {
      const removedId = event?.detail?.productId;
      if (!removedId) return;
      setProducts((prev) => prev.filter((product) => product._id !== removedId));
      if (activeProduct?._id === removedId) {
        setActiveProduct(null);
      }
    };

    window.addEventListener('product-removed', handleProductRemoved);
    return () => window.removeEventListener('product-removed', handleProductRemoved);
  }, [activeProduct]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      
      const response = await fetch(`${API_URL}/all`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status}`);
      }

      const data = await response.json();
      console.log("Products fetched:", data);
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(`Error: ${err.message}`);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||
      product.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "All" || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const stores = filteredProducts.reduce((acc, product) => {
    const sellerIdValue = product.sellerId && typeof product.sellerId === "object"
      ? product.sellerId._id
      : product.sellerId;

    if (!sellerIdValue) return acc;

    const sellerNameValue = product.sellerName
      || (product.sellerId && typeof product.sellerId === "object" ? product.sellerId.username : null)
      || "kemp Store";

    const sellerEmailValue = product.sellerEmail
      || (product.sellerId && typeof product.sellerId === "object" ? product.sellerId.collegeEmail : null);

    if (!acc[sellerIdValue]) {
      acc[sellerIdValue] = {
        sellerId: sellerIdValue,
        sellerName: sellerNameValue,
        sellerEmail: sellerEmailValue,
        products: [],
        coverImage: product.imageUrl
      };
    }
    acc[sellerIdValue].products.push(product);
    if (!acc[sellerIdValue].coverImage && product.imageUrl) {
      acc[sellerIdValue].coverImage = product.imageUrl;
    }
    return acc;
  }, {});

  const storeList = Object.values(stores);
  const isSearching = searchTerm.trim().length > 0;

  return (
    <div className="min-h-screen text-white p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-4">kemp - Buy Items</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200">
            {error}
          </div>
        )}

        {/* Categories bar under title */}
        <div className="mb-6">
          <CategoryDropdown
            value={filterCategory}
            onChange={(val) => setFilterCategory(val)}
            options={categories}
            inline={true}
          />
        </div>

        {/* Search box centered */}
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="p-2 rounded-lg bg-gray-800 border border-gray-600 text-white w-full max-w-2xl"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-xl text-gray-400">Loading products...</div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {isSearching ? (
              filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div
                    key={product._id}
                    className="bg-gray-900 p-4 rounded-lg shadow-lg cursor-pointer hover:scale-105 transition flex flex-col justify-between min-h-[340px]"
                    onClick={() => setActiveProduct(product)}
                  >
                    <div>
                      <img
                        src={getImageUrl(product.imageUrl)}
                        alt={product.title}
                        className="w-full h-44 object-cover rounded-lg mb-4"
                        onError={(e) => {
                          e.currentTarget.src = "https://via.placeholder.com/300x200?text=Image+Not+Found";
                        }}
                      />
                      <h3 className="text-white font-bold text-lg">{product.title}</h3>
                      <p className="text-gray-400 text-sm mb-2">{product.category}</p>
                      {product.price !== undefined && product.price !== null && Number.isFinite(Number(product.price)) && (
                        <div className="text-yellow-400 font-bold text-lg mt-1">₹{Number(product.price).toLocaleString()}</div>
                      )}
                    </div>

                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-500 text-sm">{product.condition}</span>
                        {product.averageRating > 0 && (
                          <span className="text-yellow-300 text-sm">⭐ {product.averageRating}</span>
                        )}
                      </div>
                      <p className="text-gray-500 text-xs">Seller: {product.sellerName}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12 text-gray-400">
                  No products found
                </div>
              )
            ) : storeList.length > 0 ? (
              storeList.map((store) => (
                <div
                  key={store.sellerId}
                  className="bg-gray-900 p-4 rounded-lg shadow-lg cursor-pointer hover:scale-105 transition flex flex-col justify-between min-h-[340px]"
                  onClick={() => setActiveStore(store)}
                >
                  <div>
                    <img
                      src={getImageUrl(store.coverImage)}
                      alt={`${store.sellerName} store`}
                      className="w-full h-44 object-cover rounded-lg mb-4"
                      onError={(e) => {
                        e.currentTarget.src = "https://via.placeholder.com/300x200?text=Store+Image";
                      }}
                    />
                    <h3 className="text-white font-bold text-lg">{store.sellerName}'s Store</h3>
                    <p className="text-gray-400 text-sm mb-2">{store.products.length} product{store.products.length === 1 ? "" : "s"}</p>
                    {Array.isArray(store.products) && store.products.length > 0 && (() => {
                      const prices = store.products.map(p => Number(p.price)).filter(v => Number.isFinite(v));
                      if (prices.length === 0) return null;
                      const min = Math.min(...prices);
                      return (<div className="text-yellow-400 font-bold text-lg mt-1">From ₹{min.toLocaleString()}</div>);
                    })()}
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-yellow-400 text-sm font-semibold">View Store</span>
                    <span className="text-gray-500 text-xs">Seller</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-400">
                No stores found
              </div>
            )}
          </div>
        </>
      )}

      {activeProduct && (
        <ProductDetailModal 
          product={activeProduct} 
          onClose={() => setActiveProduct(null)} 
        />
      )}

      {activeStore && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-gray-900 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-y-auto p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-yellow-400">{activeStore.sellerName}'s Store</h2>
                <p className="text-gray-400 text-sm">{activeStore.products.length} product{activeStore.products.length === 1 ? "" : "s"}</p>
              </div>
              <button
                onClick={() => setActiveStore(null)}
                className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeStore.products.map((product) => (
                <div
                  key={product._id}
                  className="bg-gray-800 p-4 rounded-lg shadow-lg cursor-pointer hover:scale-105 transition"
                  onClick={() => {
                    setActiveStore(null);
                    setActiveProduct(product);
                  }}
                >
                  <img
                    src={getImageUrl(product.imageUrl)}
                    alt={product.title}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                    onError={(e) => {
                      e.currentTarget.src = "https://via.placeholder.com/300x200?text=Image+Not+Found";
                    }}
                  />
                  <h3 className="text-white font-bold text-base">{product.title}</h3>
                  <p className="text-gray-400 text-xs mb-2">{product.category}</p>
                  {product.price !== undefined && product.price !== null && Number.isFinite(Number(product.price)) && (
                    <div className="text-yellow-400 font-semibold">₹{Number(product.price).toLocaleString()}</div>
                  )}
                  <div className="flex justify-end items-center">
                    <span className="text-gray-500 text-xs">{product.condition}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}