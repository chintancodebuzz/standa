import React from "react";
import { Icon } from "@iconify/react";
import PropTypes from "prop-types";

/**
 * NoDataFound Component
 * 
 * @param {Object} props
 * @param {string} props.icon - Icon name from Iconify (default: "mdi:package-variant-closed")
 * @param {string} props.title - Main title/text (default: "No Products Found")
 * @param {string} props.description - Subtitle/description text
 * @param {string} props.iconSize - Size of the icon (default: "48")
 * @param {boolean} props.center - Whether to center the component (default: true)
 * @param {string} props.customClassName - Additional custom classes
 * @param {React.ReactNode} props.children - Additional children/content
 * @param {Object} props.iconStyle - Additional styles for the icon
 */
const NoDataFound = ({
    icon = "mdi:package-variant-closed",
    title = "No Products Found",
    description = "No products available at the moment",
    iconSize = "48",
    center = true,
    customClassName = "",
    children,
    iconStyle = {},
}) => {
    return (
        <div
            className={`${center ? "text-center" : ""} p-8 rounded-lg text-[#666666] ${customClassName}`}
        >
            <Icon
                icon={icon}
                width={iconSize}
                height={iconSize}
                style={{
                    margin: "0 auto 1rem",
                    opacity: 0.5,
                    ...iconStyle,
                }}
            />
            <h3 className="text-lg font-semibold mb-2 text-[#1a1a1a]">{title}</h3>
            <p className="text-sm mb-4">{description}</p>
            {children && <div className="mt-4">{children}</div>}
        </div>
    );
};

NoDataFound.propTypes = {
    icon: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    iconSize: PropTypes.string,
    center: PropTypes.bool,
    customClassName: PropTypes.string,
    children: PropTypes.node,
    iconStyle: PropTypes.object,
};

export default NoDataFound;