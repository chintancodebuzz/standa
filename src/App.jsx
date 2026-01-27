// App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Support from "./pages/support/Support";
import CatalogDownload from "./pages/support/CatalogDownload";
import Company from "./pages/company/Company";
import Contact from "./pages/contact/Contact";
import MainLayout from "./layout/MainLayout";
import Products from "./pages/product/Products";
import ProductDetail from "./pages/product/ProductDetail";
import PulsesVideos from "./pages/company/PulsedVideos";
import Careers from "./pages/company/Careers";
import NotFound from "./components/404/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Redirect root to products */}
        <Route index element={<Navigate to="/products" replace />} />

        {/* Products routes */}
        <Route path="products" element={<Products />} />
        <Route path="products/category/:categoryId" element={<Products />} />
        <Route path="product/:productId" element={<ProductDetail />} />
        {/* <Route
            path="products/category/:categoryId/subcategory/:subCategoryId"
            element={<ProductsSubcategoryPage />}
          />
          <Route
            path="products/category/:categoryId/subcategory/:subCategoryId/child/:childId"
            element={<ProductsChildPage />}
          /> */}

        {/* Support routes */}
        <Route path="support" element={<Support />} />
        <Route path="support/downloads" element={<CatalogDownload />} />
        {/* <Route path="support/search" element={<SupportSearchPage />} />
          <Route path="support/faqs" element={<SupportFAQsPage />} /> */}

        {/* Company routes */}
        <Route path="company" element={<Company />} />
        <Route path="company/pulsed-videos" element={<PulsesVideos />} />
        <Route path="company/careers" element={<Careers />} />

        {/* Contacts routes */}
        <Route path="contacts" element={<Contact />} />
        {/* <Route path="contacts/sales" element={<ContactsSalesPage />} /> */}

        {/* 404 - Catch all route */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
