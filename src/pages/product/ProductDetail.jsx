import { Icon } from "@iconify/react";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import Skeleton from "../../components/Skeleton";
import PageHeading from "../../components/PageHeading";
import Laboratory from "../../assets/product/laboratory.svg";
import Drawings from "../../assets/product/drawings.svg";
import Printable from "../../assets/product/printable.svg";
export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    fetchProductDetail();
  }, [productId]);

  useEffect(() => {
    if (product?.categoryId?._id) {
      fetchRelatedProducts();
    }
  }, [product]);

  const fetchProductDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosClient.get("/products/productDetail", {
        params: { productId },
      });
      const data = res?.data?.data || null;
      setProduct(data);
    } catch (error) {
      console.error("Error fetching product detail:", error);
      setError("Failed to load product details");
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedProducts = async () => {
    setRelatedLoading(true);
    try {
      const res = await axiosClient.get("/products/productList", {
        params: { categoryId: product.categoryId._id },
      });
      const data = res?.data?.data || [];
      const filtered = data.filter((p) => p._id !== productId).slice(0, 5);
      setRelatedProducts(filtered);
    } catch (error) {
      console.error("Error fetching related products:", error);
      setRelatedProducts([]);
    } finally {
      setRelatedLoading(false);
    }
  };

  const handleRelatedProductClick = (id) => {
    navigate(`/product/${id}`);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="text-[#1a1a1a]">
        <div className="">
          {/* Breadcrumb Skeleton */}
          <div className="mb-8">
            <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-64 animate-pulse"></div>
          </div>

          {/* Main Product Detail Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left Column - Image Gallery Skeleton */}
            <div>
              <div className="mb-6">
                <div className="h-96 rounded-xl bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse"></div>
              </div>
              {/* <div className="flex gap-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-20 h-20 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse"></div>
                ))}
              </div> */}
            </div>

            {/* Right Column - Product Info Skeleton */}
            <div>
              <div className="mb-6">
                <div className="h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-3/4 mb-3 animate-pulse"></div>
                <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-1/2 animate-pulse"></div>
              </div>

              <div className="space-y-6">
                {/* Category Skeleton */}
                <div className="p-4 rounded-lg border border-gray-200 animate-pulse">
                  <div className="space-y-3">
                    <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-32"></div>
                    <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-48"></div>
                  </div>
                </div>

                {/* Features Skeleton */}
                <div>
                  <div className="h-5 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-32 mb-3 animate-pulse"></div>
                  <div className="space-y-2">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded"></div>
                        <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-48"></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons Skeleton */}
                <div className="space-y-3 pt-6 border-t border-gray-200">
                  <div className="h-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"></div>
                  <div className="h-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Skeleton */}
          <div className="mt-12">
            <div className="flex gap-6 mb-6">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-32 animate-pulse"
                ></div>
              ))}
            </div>
            <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl animate-pulse"></div>
          </div>

          {/* Related Products Skeleton */}
          <div className="mt-12">
            <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-48 mb-6 animate-pulse"></div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-40 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg mb-3"></div>
                  <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6 py-8 text-[#1a1a1a]">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center mx-auto mb-6">
            <Icon
              icon="mdi:alert-circle"
              width="32"
              height="32"
              className="text-red-600"
            />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">
            Product Not Found
          </h3>
          <p className="text-gray-600 mb-6">
            {error ||
              "The product you are looking for does not exist or has been removed."}
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate("/products")}
              className="px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-[#025a70] to-[#0288d1] hover:shadow-lg transition-all"
            >
              Browse Products
            </button>
            <button
              onClick={fetchProductDetail}
              className="px-6 py-3 rounded-lg font-semibold text-gray-700 border border-gray-300 hover:bg-gray-50 transition-all"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 text-[#1a1a1a]">
      <div>
        <PageHeading title={product?.title} />

        {/* Main Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          {/* Left Column - Product Images */}
          <div>
            {/* Main Image */}
            <div className="mb-6">
              <div className="relative rounded-xl overflow-hidden ">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-auto object-fill max-h-[500px] rounded-xl"
                  onError={(e) => {
                    e.target.src = "/placeholder.svg";
                  }}
                />
                {product.newProduct && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-gradient-to-r from-[#025a70] to-[#0288d1] text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                      NEW ARRIVAL
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Product Information */}
          <div>
            {/* Product Title and Category */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.title}
              </h1>
            </div>

            {/* Quick Actions Bar */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#025a70] transition-colors pb-2">
                <img src={Printable} alt="" className="" />
                Printable Version
              </button>
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#025a70] transition-colors pb-2">
                <img src={Drawings} alt="" className="" />
                View Drawings
              </button>
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#025a70] transition-colors pb-2">
                <img src={Laboratory} alt="" className="" />
                Photo in Laboratory
              </button>
            </div>

            {/* Product Specifications */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Specifications
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#025a70] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Top skin:</span> 5 mm thick
                    ferromagnetic stainless steel
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#025a70] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Honeycomb core:</span> 0.25
                    mm thick steel with density of 125-250 kg/m³
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#025a70] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Mounting holes:</span> M6
                    holes spaced by 25 mm, sealed by default
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#025a70] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Flatness:</span> +0.1 mm/m²
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#025a70] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Custom options:</span>{" "}
                    Custom dimensions and laser ports available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mb-12">
          <div className="flex gap-8 border-b border-gray-200 mb-6">
            <button
              className={`pb-3 font-semibold text-sm relative cursor-pointer ${
                activeTab === "description"
                  ? "text-[#025a70]"
                  : "text-gray-600 hover:text-gray-900"
              }`}
              onClick={() => setActiveTab("description")}
            >
              Description
              {activeTab === "description" && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#025a70] to-[#0288d1]"></div>
              )}
            </button>
            <button
              className={`pb-3 font-semibold text-sm relative cursor-pointer ${
                activeTab === "features"
                  ? "text-[#025a70]"
                  : "text-gray-600 hover:text-gray-900"
              }`}
              onClick={() => setActiveTab("features")}
            >
              Features & Benefits
              {activeTab === "features" && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#025a70] to-[#0288d1]"></div>
              )}
            </button>
            <button
              className={`pb-3 font-semibold text-sm relative cursor-pointer ${
                activeTab === "specifications"
                  ? "text-[#025a70]"
                  : "text-gray-600 hover:text-gray-900"
              }`}
              onClick={() => setActiveTab("specifications")}
            >
              Technical Specifications
              {activeTab === "specifications" && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#025a70] to-[#0288d1]"></div>
              )}
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 rounded-xl border border-gray-200 bg-white">
            {activeTab === "description" && (
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Honeycomb Table Tops 1HT provide the base on which precision
                  optical and laser work is performed. The table tops have a
                  honeycomb core inside. The table tops meet high requirements
                  for rigidity, flatness, vibration isolation and damping.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We work constantly to improve the design, weight and cost
                  effectiveness of the table tops. Standard Honeycomb Tabletop
                  1HT consists of a 5 mm thick cold-rolled stainless
                  ferromagnetic steel top skin, and 3-6 mm thick bottom skin,
                  both bound under high pressure to a honeycomb core, using a
                  special epoxy resin.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The top skin has a pattern (grid) of M6 holes spaced by 25 mm
                  with ±0.1 mm accuracy. It allows to make very quick
                  experimental setups, and, at the same time, ensures a high
                  level of precision and reproducibility.
                </p>
              </div>
            )}
            {activeTab === "features" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-br from-blue-50 to-white border border-blue-100">
                  <Icon
                    icon="mdi:check-circle"
                    width="20"
                    height="20"
                    className="text-[#025a70] mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">
                      High Precision
                    </p>
                    <p className="text-sm text-gray-600">
                      ±0.1 mm accuracy for experimental setups
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-br from-blue-50 to-white border border-blue-100">
                  <Icon
                    icon="mdi:shield-check"
                    width="20"
                    height="20"
                    className="text-[#025a70] mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">
                      Premium Quality
                    </p>
                    <p className="text-sm text-gray-600">
                      Stainless steel construction with honeycomb core
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-br from-blue-50 to-white border border-blue-100">
                  <Icon
                    icon="mdi:vibrate"
                    width="20"
                    height="20"
                    className="text-[#025a70] mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">
                      Vibration Damping
                    </p>
                    <p className="text-sm text-gray-600">
                      Special epoxy resin for optimal stability
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-br from-blue-50 to-white border border-blue-100">
                  <Icon
                    icon="mdi:cogs"
                    width="20"
                    height="20"
                    className="text-[#025a70] mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">
                      Customizable
                    </p>
                    <p className="text-sm text-gray-600">
                      Custom dimensions and laser ports available
                    </p>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "specifications" && (
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 font-semibold text-gray-700">
                          Material
                        </td>
                        <td className="py-3 text-gray-600">
                          Ferromagnetic stainless steel
                        </td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 font-semibold text-gray-700">
                          Thickness
                        </td>
                        <td className="py-3 text-gray-600">
                          5 mm top skin, 3-6 mm bottom skin
                        </td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 font-semibold text-gray-700">
                          Core Density
                        </td>
                        <td className="py-3 text-gray-600">125-250 kg/m³</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 font-semibold text-gray-700">
                          Flatness
                        </td>
                        <td className="py-3 text-gray-600">+0.1 mm/m²</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 font-semibold text-gray-700">
                          Mounting Holes
                        </td>
                        <td className="py-3 text-gray-600">
                          M6, 25 mm spacing
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-[#025A70]">
              RELATED PRODUCT
            </h2>
            <button
              onClick={() =>
                navigate(`/products/category/${product.categoryId?._id}`)
              }
              className="text-sm font-semibold text-[#025a70] hover:text-[#0288d1] flex items-center gap-1 transition-colors"
            >
              View All
              <Icon icon="mdi:arrow-right" width="16" height="16" />
            </button>
          </div>

          {relatedLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse flex flex-col items-center"
                >
                  {/* Square skeleton */}
                  <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-gray-200 to-gray-300 mb-2"></div>
                  <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-3/4 mx-auto"></div>
                </div>
              ))}
            </div>
          ) : relatedProducts.length > 0 ? (
            <div className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-4">
              {relatedProducts.map((relatedProduct) => (
                <div
                  key={relatedProduct._id}
                  className="flex flex-col items-start cursor-pointer"
                  onClick={() => handleRelatedProductClick(relatedProduct._id)}
                >
                  {/* Square image */}
                  <div className="w-full aspect-square overflow-hidden mb-2">
                    <img
                      src={relatedProduct.image || "/placeholder.svg"}
                      alt={relatedProduct.title}
                      className="w-full h-full rounded-xl object-cover"
                      onError={(e) => {
                        e.target.src = "/placeholder.svg";
                      }}
                    />
                  </div>

                  {/* Title */}
                  <h4 className="text-[16px] font-bold text-[#025A70] text-center line-clamp-2">
                    {relatedProduct.title}
                  </h4>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
              <Icon
                icon="mdi:package-variant"
                width="48"
                height="48"
                className="mx-auto mb-4 text-gray-400"
              />
              <p className="text-gray-600">No related products found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
