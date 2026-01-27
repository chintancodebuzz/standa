import React from "react";
import PageHeading from "../../components/PageHeading";
import DownloadPDF from "../../assets/customer_support/download_pdf.svg";

// Static catalog data
const catalogData = [
  {
    id: 1,
    title: "Standa Motion Control 2025",
    size: "11.5 MB",
    description: null,
  },
  {
    id: 2,
    title: "Standa Planar Stages 2025",
    size: "2.97 MB",
    description: null,
  },
  {
    id: 3,
    title: "Standa Direct Drive Rotation Stages 2025",
    size: "2.12 MB",
    description: null,
  },
  {
    id: 4,
    title: "Standa Linear Modules 2025",
    size: "3.82 MB",
    description: null,
  },
  {
    id: 5,
    title: "Standa Industrial Vertical Stages 2025",
    size: "2.45 MB",
    description: null,
  },
  {
    id: 6,
    title: "Standa Motion Control for SPACE 2025",
    size: "2.28 MB",
    description: null,
  },
  {
    id: 7,
    title: "Full Opto-Mechanics Catalog 2016-2017",
    size: "46.3 MB",
    description: `Full version of Standa printed catalog of opto-mechanical products in PDF format. This catalog contains comprehensive information about our optical tables, breadboards, mounts, positioners, and other precision optical components. The catalog has been updated with new products and specifications. All technical details, dimensions, and specifications are included for easy reference.`,
  },
];

const CatalogDownload = () => {
  const handleDownload = (catalog) => {
    // Handle download logic here
    console.log("Downloading:", catalog.title);
    // You can add actual download functionality here
  };

  return (
    <div className="px-6 py-6">
      <PageHeading title="Catalog Download" />

      <div className="space-y-4">
        {catalogData.map((catalog) => (
          <div
            key={catalog.id}
            className="bg-gray-50 border border-[#e8e8e8] rounded-lg py-1 px-3 flex items-center justify-between gap-6 hover:shadow-sm transition-shadow"
          >
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold text-[#025a70] mb-1">
                {catalog.title}
              </h3>
              <p className="text-sm text-[#666666] mb-1">
                ({catalog.size})
              </p>
              {catalog.description && (
                <div className="mt-1 pt-1">
                  <p className="text-xs text-[#666666] leading-relaxed">
                    {catalog.description}
                  </p>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 justify-end">
              <div>
                <span className="text-sm text-[#025A70]">Download Catalog</span>
              </div>
              <button
                onClick={() => handleDownload(catalog)}
              >
                <img src={DownloadPDF} alt="Download" className="w-8 h-8 cursor-pointer" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CatalogDownload;

