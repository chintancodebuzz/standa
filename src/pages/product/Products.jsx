import { Icon } from "@iconify/react";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import Skeleton from "../../components/Skeleton";
import PageHeading from "../../components/PageHeading";
import NoDataFound from "../../components/NoDataFound/NoDataFound";

export default function Products() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState("Products");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, [categoryId]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      if (categoryId) {
        const res = await axiosClient.get("/products/productList", {
          params: { categoryId },
        });
        const data = res?.data?.data || [];
        setProducts(data);
        if (data.length > 0) {
          setCategoryName(data[0].categoryId?.name || "Products");
        }
      } else {
        setProducts([]);
        setCategoryName("All Products");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setError("Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetail = (productId) => {
    navigate(`/product/${productId}`);
  };

  const ProductCard = ({ product, position = "left" }) => (
    <div className="group relative">
      <div className="flex items-center gap-5">
        {/* Image Container */}
        <div className="relative w-24 h-24 flex-shrink-0">
          <div className="w-full h-full rounded-lg overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 cursor-pointer"
              onClick={() => handleViewDetail(product._id)}
              onError={(e) => {
                e.target.src = "/placeholder.svg";
              }}
            />
          </div>
          {/* New Product Badge */}
          {product.newProduct && (
            <div className="absolute -top-2 -right-2 z-10">
              <div className="bg-[#025a70] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                NEW
              </div>
            </div>
          )}
        </div>

        {/* Content Container */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h3
                className="text-base font-bold text-gray-900 line-clamp-1 cursor-pointer hover:text-[#025a70] transition-colors"
                onClick={() => handleViewDetail(product._id)}
              >
                {product.title}
              </h3>
              <p className="text-xs text-gray-600  font-medium">
                {product.categoryId?.name}
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-700 line-clamp-2 mb-1">
            {product.description}
          </p>

          <button
            className="group/btn inline-flex items-center gap-1 text-sm font-semibold text-[#025a70] hover:text-[#0288d1] transition-colors underline cursor-pointer"
            onClick={() => handleViewDetail(product._id)}
          >
            MORE
            <Icon
              icon="mdi:arrow-right"
              width="14"
              height="14"
              className="group-hover/btn:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="px-6 py-6 text-[#1a1a1a]">
      {/* Main Header Section */}
      <PageHeading title={categoryName} />

      {/* Error State */}
      {error && !loading && (
        <div className="p-4 rounded-lg text-center mb-6 bg-red-100 text-[#1a1a1a]">
          <p>{error}</p>
          <button
            onClick={fetchProducts}
            className="mt-2 px-4 py-2 rounded text-sm font-semibold text-white bg-[#025a70] transition-all hover:opacity-90"
          >
            Retry
          </button>
        </div>
      )}

      {/* Products List with Alternating Layout */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left skeleton */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#025a70]">
              Optical Tables
            </h3>
            <div className="space-y-3">
              <Skeleton type="list-item" count={6} />
            </div>
          </div>
          {/* Right skeleton */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#025a70]">
              New Product
            </h3>
            <div className="p-4 bg-white rounded-lg border border-gray-200">
              <Skeleton type="list-item" count={6} />
            </div>
          </div>
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Old Products (newProduct: false) */}
          <div className="space-y-6">
            {(() => {
              const oldProducts = products.filter((p) => !p.newProduct);
              return oldProducts.length > 0 ? (
                oldProducts.map((product) => (
                  <div
                    key={product._id}
                    className="pb-6 "
                  >
                    <ProductCard product={product} position="left" />
                  </div>
                ))
              ) : (
                <NoDataFound
                  title="No Regular Products"
                  description="No standard products available in this category"
                  iconSize="36"
                  customClassName="text-left"
                />
              );
            })()}
          </div>

          {/* Right Column - New Products (newProduct: true) */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#025a70]">
              New Products
            </h3>
            <div className="p-4 border border-gray-200 space-y-4 rounded-xl">
              {(() => {
                const newProducts = products.filter((p) => p.newProduct);
                return newProducts.length > 0 ? (
                  newProducts.map((product) => (
                    <div
                      key={product._id}
                    >
                      <ProductCard product={product} position="left" />
                    </div>
                  ))
                ) : (
                  <NoDataFound
                    title="No New Products"
                    description="No new products available at the moment"
                    icon="mdi:star-outline"
                    iconSize="36"
                  />
                );
              })()}
            </div>
          </div>
        </div>
      ) : (
        <NoDataFound
          icon="mdi:package-variant-closed"
          title={categoryId ? "No Products Found" : "No Products Available"}
          description={
            categoryId
              ? "No products available in this category"
              : "No products available at the moment"
          }
          iconSize="48"
        >
          {categoryId && (
            <button
              onClick={() => navigate("/products")}
              className="mt-4 px-4 py-2 rounded text-sm font-semibold text-white bg-[#025a70] transition-all hover:opacity-90"
            >
              Browse All Products
            </button>
          )}
        </NoDataFound>
      )}
    </div>
  );
}