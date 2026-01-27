import React from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="px-6 py-6 flex flex-col items-center justify-center min-h-[60vh]">
      {/* Animated SVG/Icon */}
      <div className="mb-6 animate-bounce">
        <Icon
          icon="mdi:alert-circle-outline"
          width="120"
          height="120"
          className="text-[#025a70] opacity-80"
        />
      </div>

      {/* 404 Text */}
      <h1 className="text-6xl font-bold text-[#025a70] mb-4 animate-pulse">
        404
      </h1>

      {/* Not Found Message */}
      <h2 className="text-2xl font-semibold text-[#1a1a1a] mb-3">
        Page Not Found
      </h2>
      <p className="text-sm text-[#666666] mb-8 text-center max-w-md">
        The page you are looking for doesn't exist or has been moved.
      </p>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2.5 rounded text-sm font-semibold text-[#025a70] border border-[#025a70] bg-transparent hover:bg-[rgba(2,90,112,0.05)] transition-colors"
        >
          <div className="flex items-center gap-2">
            <Icon icon="mdi:arrow-left" width="18" height="18" />
            Go Back
          </div>
        </button>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2.5 rounded text-sm font-semibold text-white bg-[#025a70] hover:opacity-90 transition-all"
        >
          <div className="flex items-center gap-2">
            <Icon icon="mdi:home" width="18" height="18" />
            Go Home
          </div>
        </button>
      </div>
    </div>
  );
};

export default NotFound;
