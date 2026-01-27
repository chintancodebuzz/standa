import React from "react";
import Gear from "../assets/gear_icon.svg";

/**
 * Reusable Page Heading Component
 * @param {string} title - The heading text to display
 * @param {string} icon - Optional custom icon path (defaults to Gear icon)
 * @param {string} iconSize - Optional icon size class (defaults to "w-6 h-6")
 * @param {string} className - Optional additional CSS classes
 */
const PageHeading = ({ 
  title, 
  icon = Gear, 
  iconSize = "w-6 h-6",
  className = "" 
}) => {
  return (
    <div className={`flex items-center gap-2 mb-6 ${className}`}>
      <img src={icon} alt="" className={iconSize} />
      <h1 className="text-xl font-semibold">
        {title}
      </h1>
    </div>
  );
};

export default PageHeading;

