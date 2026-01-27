"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import { NavLink, useLocation, useParams } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import Skeleton from "../Skeleton";
import Gear_Icon from "../../assets/sidebar/sidebar_gear_icon.svg";
import Arrow from "../../assets/sidebar/arrow.svg";
export default function Sidebar({ items = [], activeMenu }) {
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [apiCategories, setApiCategories] = useState([]);
  const [apiSubcategories, setApiSubcategories] = useState({});
  const [apiChildCategories, setApiChildCategories] = useState({});
  const [loading, setLoading] = useState({
    categories: false,
    subcategories: {},
    childCategories: {},
  });
  const [expandedCategories, setExpandedCategories] = useState(new Set());
  const [expandedSubcategories, setExpandedSubcategories] = useState(new Set());

  const location = useLocation();
  const params = useParams();
  const resizeRef = useRef(null);
  const sidebarRef = useRef(null);

  // Fetch categories only for products menu
  useEffect(() => {
    if (activeMenu === "products" && apiCategories.length === 0) {
      fetchCategories();
    }
  }, [activeMenu]);

  // Auto-expand category if in product route
  useEffect(() => {
    if (params.categoryId && activeMenu === "products") {
      setExpandedCategories(new Set([params.categoryId]));

      if (!apiSubcategories[params.categoryId]) {
        fetchSubcategories(params.categoryId);
      }

      if (params.subCategoryId) {
        setExpandedSubcategories(new Set([params.subCategoryId]));

        if (!apiChildCategories[params.subCategoryId]) {
          fetchChildCategories(params.subCategoryId);
        }
      }
    }
  }, [params, activeMenu]);

  const fetchCategories = async () => {
    if (apiCategories.length > 0) return;

    setLoading((prev) => ({ ...prev, categories: true }));
    try {
      const res = await axiosClient.get("/products/categorylist");
      const data = res?.data?.data || [];
      setApiCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setApiCategories([]);
    } finally {
      setLoading((prev) => ({ ...prev, categories: false }));
    }
  };

  const fetchSubcategories = async (categoryId) => {
    if (!categoryId || apiSubcategories[categoryId]) return;

    setLoading((prev) => ({
      ...prev,
      subcategories: { ...prev.subcategories, [categoryId]: true },
    }));

    try {
      const res = await axiosClient.get("/products/Subcategorylist", {
        params: { categoryId },
      });
      const data = res?.data?.data || [];
      setApiSubcategories((prev) => ({
        ...prev,
        [categoryId]: data,
      }));
    } catch (error) {
      console.error(
        `Error fetching subcategories for category ${categoryId}:`,
        error
      );
      setApiSubcategories((prev) => ({
        ...prev,
        [categoryId]: [],
      }));
    } finally {
      setLoading((prev) => ({
        ...prev,
        subcategories: { ...prev.subcategories, [categoryId]: false },
      }));
    }
  };

  const fetchChildCategories = async (subCategoryId) => {
    if (!subCategoryId || apiChildCategories[subCategoryId]) return;

    setLoading((prev) => ({
      ...prev,
      childCategories: { ...prev.childCategories, [subCategoryId]: true },
    }));

    try {
      const res = await axiosClient.get("/products/childCategoryList", {
        params: { subCategoryId },
      });
      const data = res?.data?.data || [];
      setApiChildCategories((prev) => ({
        ...prev,
        [subCategoryId]: data,
      }));
    } catch (error) {
      console.error(
        `Error fetching child categories for subcategory ${subCategoryId}:`,
        error
      );
      setApiChildCategories((prev) => ({
        ...prev,
        [subCategoryId]: [],
      }));
    } finally {
      setLoading((prev) => ({
        ...prev,
        childCategories: { ...prev.childCategories, [subCategoryId]: false },
      }));
    }
  };

  const toggleCategoryExpand = async (categoryId) => {
    const newExpanded = new Set(expandedCategories);
    const isExpanding = !newExpanded.has(categoryId);

    if (isExpanding) {
      newExpanded.add(categoryId);
      await fetchSubcategories(categoryId);
    } else {
      newExpanded.delete(categoryId);
    }

    setExpandedCategories(newExpanded);
  };

  const toggleSubcategoryExpand = async (subCategoryId) => {
    const newExpanded = new Set(expandedSubcategories);
    const isExpanding = !newExpanded.has(subCategoryId);

    if (isExpanding) {
      newExpanded.add(subCategoryId);
      await fetchChildCategories(subCategoryId);
    } else {
      newExpanded.delete(subCategoryId);
    }

    setExpandedSubcategories(newExpanded);
  };

  // Resize handler
  useEffect(() => {
    const handleMouseDown = (e) => {
      e.preventDefault();
      const startX = e.clientX;
      const startWidth = sidebarWidth;

      const handleMouseMove = (e) => {
        const diff = e.clientX - startX;
        const newWidth = Math.max(200, Math.min(400, startWidth + diff));
        setSidebarWidth(newWidth);
      };

      const handleMouseUp = () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    };

    const resizeElement = resizeRef.current;
    if (resizeElement) {
      resizeElement.addEventListener("mousedown", handleMouseDown);
      return () =>
        resizeElement.removeEventListener("mousedown", handleMouseDown);
    }
  }, [sidebarWidth]);

  // Render static menu items
  const renderStaticMenuItem = (menu) => (
    <div key={menu.id}>
      <div
        className="w-full px-4 py-2 text-sm flex items-center gap-2.5 transition-all"
        style={{
          color: menu.isBold
            ? "var(--color-primary)"
            : "var(--color-text-secondary)",
          fontWeight: menu.isBold ? "700" : "600",
        }}
      >
        {/* Icon handling */}
        {typeof menu.icon === "string" && menu.icon.startsWith("mdi:") ? (
          <img src={Gear_Icon} alt="Gear_Icon" className="w-4 h-4" />
        ) : (
          <img
            src={menu.icon}
            alt={`${menu.label} icon`}
            className="w-4 h-4 object-contain"
            style={{ flexShrink: 0 }}
          />
        )}
        <span className="flex-1 text-left truncate text-[13px]">{menu.label}</span>
      </div>

      {/* Static subcategories - always visible */}
      {menu.subCategories && menu.subCategories.length > 0 && (
        <div className="overflow-hidden">
          {menu.subCategories.map((subItem, idx) => (
            <NavLink
              key={idx}
              to={subItem.path}
              className="flex items-center gap-2 px-4 py-0.5 text-sm transition-all hover:bg-gray-50"
              style={({ isActive }) => ({
                paddingLeft: "2rem",
                color: isActive
                  ? "var(--color-primary)"
                  : "var(--color-text-secondary)",
                fontWeight: isActive ? "600" : "400",
                backgroundColor: isActive
                  ? "rgba(2, 90, 112, 0.05)"
                  : "transparent",
              })}
            >
              <img src={Arrow} alt="Gear_Icon" className="w-4 h-4" />

              <span className="truncate text-[13px]">{subItem.label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );

  // Render dynamic product categories from API
  const renderProductCategories = () => {
    if (loading.categories) {
      return <Skeleton type="category" count={4} />;
    }

    if (apiCategories.length === 0 && !loading.categories) {
      return (
        <div className="px-4 py-2 text-sm text-gray-500">
          No categories found
        </div>
      );
    }

    return apiCategories.map((category) => {
      const categoryId = category._id;
      const categoryName = category.name;
      const isCategoryExpanded = expandedCategories.has(categoryId);
      const isActiveCategory = params.categoryId === categoryId;

      return (
        <div
          key={categoryId}
          className="border-b border-gray-100 last:border-b-0"
        >
          {/* Category Item */}
          <div className="relative">
            <button
              onClick={() => toggleCategoryExpand(categoryId)}
              className="w-full px-4 py-1.5 text-xs flex items-center justify-between hover:bg-gray-50 transition-all"
              style={{
                color: isActiveCategory
                  ? "var(--color-primary)"
                  : "var(--color-text-secondary)",
                fontWeight: isActiveCategory ? "600" : "500",
                backgroundColor: isActiveCategory
                  ? "rgba(2, 90, 112, 0.05)"
                  : "transparent",
              }}
            >
              <div className="flex items-center gap-2.5">
                {/* <Icon
                  icon="mdi:folder-outline"
                  width="16"
                  height="16"
                  style={{
                    color: isActiveCategory
                      ? "var(--color-primary)"
                      : "var(--color-text-secondary)",
                    flexShrink: 0,
                  }}
                /> */}
                <img src={Gear_Icon} alt="Gear_Icon" className="w-4 h-4" />
                <NavLink
                  to={`/products/category/${categoryId}`}
                  className="flex-1 text-left truncate hover:text-primary text-[14px] text-[#025A70]"
                  onClick={(e) => e.stopPropagation()}
                >
                  {categoryName}
                </NavLink>
              </div>
              <Icon
                icon={
                  isCategoryExpanded ? "mdi:chevron-down" : "mdi:chevron-right"
                }
                width="14"
                height="14"
                style={{ flexShrink: 0 }}
              />
            </button>
          </div>

          {/* Subcategories */}
          {isCategoryExpanded && (
            <div className="pl-4">
              {loading.subcategories[categoryId] ? (
                <Skeleton type="subcategory" count={2} />
              ) : (
                <>
                  {apiSubcategories[categoryId]?.length > 0 ? (
                    apiSubcategories[categoryId]
                      .filter((sub) => sub.categoryId?._id === categoryId)
                      .map((subcategory) => {
                        const subId = subcategory._id;
                        const subName = subcategory.name;
                        const isSubcategoryExpanded =
                          expandedSubcategories.has(subId);
                        const isActiveSubcategory =
                          params.subCategoryId === subId;

                        return (
                          <div key={subId} className="border-t border-gray-50">
                            {/* Subcategory Item */}
                            <div className="relative">
                              <button
                                onClick={() => toggleSubcategoryExpand(subId)}
                                className="w-full px-4 py-0.5 text-sm flex items-center justify-between hover:bg-gray-50 transition-all"
                                style={{
                                  paddingLeft: "1rem",
                                  backgroundColor: isActiveSubcategory
                                    ? "rgba(2, 90, 112, 0.03)"
                                    : "transparent",
                                }}
                              >
                                <div className="flex items-start gap-2">
                                  {/* <Icon
                                    icon="mdi:folder-multiple-outline"
                                    width="12"
                                    height="12"
                                    style={{ flexShrink: 0, opacity: 0.7 }}
                                  /> */}
                                  <img
                                    src={Arrow}
                                    alt="Gear_Icon"
                                    className="w-4 h-5"
                                  />
                                  <NavLink
                                    to={`/products/category/${categoryId}/subcategory/${subId}`}
                                    className={`flex-1 text-left truncate text-[13px] ${isActiveSubcategory
                                      ? "text-primary font-medium"
                                      : "hover:text-primary"
                                      }`}
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {subName}
                                  </NavLink>
                                </div>
                                <Icon
                                  icon={
                                    isSubcategoryExpanded
                                      ? "mdi:chevron-down"
                                      : "mdi:chevron-right"
                                  }
                                  width="12"
                                  height="12"
                                  style={{ flexShrink: 0 }}
                                />
                              </button>
                            </div>

                            {/* Child Categories */}
                            {isSubcategoryExpanded && (
                              <div className="pl-8">
                                {loading.childCategories[subId] ? (
                                  <Skeleton type="childcategory" count={2} />
                                ) : (
                                  <>
                                    {apiChildCategories[subId]?.length > 0 ? (
                                      apiChildCategories[subId]
                                        .filter(
                                          (child) =>
                                            child.subCategoryId?._id === subId
                                        )
                                        .map((child) => {
                                          const childId = child._id;
                                          const childName = child.name;
                                          const isActiveChild =
                                            params.childId === childId;

                                          return (
                                            <NavLink
                                              key={childId}
                                              to={`/products/category/${categoryId}/subcategory/${subId}/child/${childId}`}
                                              className="block px-4 py-1.5 text-sm hover:bg-gray-50 transition-all border-t border-gray-50"
                                              style={{
                                                color: isActiveChild
                                                  ? "var(--color-primary)"
                                                  : "var(--color-text-secondary)",
                                                fontWeight: isActiveChild
                                                  ? "600"
                                                  : "400",
                                                backgroundColor: isActiveChild
                                                  ? "rgba(2, 90, 112, 0.05)"
                                                  : "transparent",
                                              }}
                                            >
                                              <div className="flex items-center gap-2">
                                                <Icon
                                                  icon="mdi:circle-small"
                                                  width="16"
                                                  height="16"
                                                  style={{
                                                    flexShrink: 0,
                                                    opacity: 0.6,
                                                    color: isActiveChild
                                                      ? "var(--color-primary)"
                                                      : "var(--color-text-secondary)",
                                                  }}
                                                />
                                                <span className="truncate">
                                                  {childName}
                                                </span>
                                              </div>
                                            </NavLink>
                                          );
                                        })
                                    ) : (
                                      <div className="px-4 py-2 text-sm text-gray-500">
                                        No child categories
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })
                  ) : (
                    <div className="px-4 py-2 text-sm text-gray-500">
                      No subcategories found
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      );
    });
  };

  // Render content based on active menu
  const renderSidebarContent = () => {
    if (activeMenu === "products") {
      return renderProductCategories();
    } else {
      // Render static menu items for other menus
      return items && items.length > 0 ? (
        items.map((menu) => renderStaticMenuItem(menu))
      ) : (
        <div className="px-4 py-4 text-center text-sm text-gray-500">
          No menu items available
        </div>
      );
    }
  };

  return (
    <div className="flex">
      <aside
        ref={sidebarRef}
        className="bg-white flex flex-col transition-all"
        style={{
          width: `${sidebarWidth}px`,
        }}
      >
        {/* Header - Dynamic based on active menu */}
        <div className="px-3 pt-4">
          <div className="flex items-center gap-2">
            <Icon
              icon={
                activeMenu === "products"
                  ? "mdi:package-variant"
                  : activeMenu === "support"
                    ? "mdi:help-circle"
                    : activeMenu === "company"
                      ? "mdi:office-building"
                      : activeMenu === "contacts"
                        ? "mdi:phone"
                        : activeMenu === "trades"
                          ? "mdi:calendar-multiple"
                          : "mdi:menu"
              }
              width="24"
              height="24"
              className="text-[#025a70]"
            />
            <h2 className="text-[17px] font-bold capitalize text-[#025A70] tracking-tight">
              {activeMenu === "products"
                ? "Products"
                : activeMenu === "support"
                  ? "Support"
                  : activeMenu === "company"
                    ? "Company"
                    : activeMenu === "contacts"
                      ? "Contact Us"
                      : activeMenu === "trades"
                        ? "Trade Shows"
                        : "Menu"}
            </h2>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto py-2 sidebar-scrollbar">
          {renderSidebarContent()}
        </nav>
      </aside>

      {/* Resize handle */}
      <div
        ref={resizeRef}
        className="flex items-center justify-center h-full cursor-col-resize"
        title="Drag to resize sidebar"
      >
        <div
          className="w-0.5 h-95/100 transition-all hover:w-1"
          style={{
            backgroundColor: "var(--color-border)",
          }}
        />
      </div>


    </div>
  );
}
